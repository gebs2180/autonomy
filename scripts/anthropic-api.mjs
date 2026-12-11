// A small Claude API client for the agent run workflow: raw HTTP with Node's fetch, no dependencies, like the repo's
// other scripts. It authenticates by workload identity federation only: it asks GitHub Actions for a fresh OIDC token
// (audience https://api.anthropic.com) each time it exchanges, so a run longer than the access token's lifetime
// (about 10 minutes for a CI token) keeps working. No API key is read, and neither token is ever printed.
// Shapes: https://platform.claude.com/docs/en/manage-claude/wif-providers/github-actions and the Managed Agents docs.

export const API = "https://api.anthropic.com";
export const API_VERSION = "2026-10-21";
export const BETA = "managed-agents-2026-04-01";
const AUDIENCE = "https://api.anthropic.com";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export class AnthropicApi {
  /** `env` needs ACTIONS_ID_TOKEN_REQUEST_URL/TOKEN and the ANTHROPIC_* federation IDs. */
  constructor({ env = process.env, fetchImpl = fetch, log = console.error } = {}) {
    this.env = env;
    this.fetch = fetchImpl;
    this.log = log;
    this.token = null;
    this.expiresAt = 0;
    for (const name of ["ANTHROPIC_FEDERATION_RULE_ID", "ANTHROPIC_ORGANIZATION_ID", "ANTHROPIC_SERVICE_ACCOUNT_ID"]) {
      if (!env[name]) throw new Error(`${name} is not set (an Actions variable; see the runbook in agents/README.md)`);
    }
    if (!env.ACTIONS_ID_TOKEN_REQUEST_URL || !env.ACTIONS_ID_TOKEN_REQUEST_TOKEN) {
      throw new Error("no GitHub OIDC token available: the job needs `permissions: id-token: write`");
    }
  }

  async githubOidcToken() {
    const url = new URL(this.env.ACTIONS_ID_TOKEN_REQUEST_URL);
    url.searchParams.set("audience", AUDIENCE);
    const res = await this.fetch(url, { headers: { authorization: `Bearer ${this.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN}` } });
    if (!res.ok) throw new ApiError(res.status, `GitHub OIDC token request failed: HTTP ${res.status}`);
    const { value } = await res.json();
    if (!value) throw new Error("GitHub returned no OIDC token");
    return value;
  }

  /** Exchanges a fresh GitHub OIDC token for a short-lived Anthropic access token. */
  async exchange() {
    const body = {
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: await this.githubOidcToken(),
      federation_rule_id: this.env.ANTHROPIC_FEDERATION_RULE_ID,
      organization_id: this.env.ANTHROPIC_ORGANIZATION_ID,
      service_account_id: this.env.ANTHROPIC_SERVICE_ACCOUNT_ID,
    };
    if (this.env.ANTHROPIC_WORKSPACE_ID) body.workspace_id = this.env.ANTHROPIC_WORKSPACE_ID;
    const res = await this.fetch(`${API}/v1/oauth/token`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      // A denied exchange is an opaque 401; the reason is on the Console's workload identity history page.
      throw new ApiError(res.status, `token exchange failed: HTTP ${res.status}. See Console → Workload identity → `
        + "history for the reason (most often: dispatched from a branch other than main).");
    }
    const json = await res.json();
    if (!json.access_token) throw new Error("token exchange returned no access_token");
    this.token = json.access_token;
    this.expiresAt = Date.now() + Number(json.expires_in ?? 300) * 1000;
  }

  async bearer(force = false) {
    if (force || !this.token || Date.now() > this.expiresAt - 90_000) await this.exchange();
    return this.token;
  }

  /**
   * One API call. Retries network errors, 429 and 5xx with backoff, and a 401 once with a fresh token. `beta` adds
   * the Managed Agents beta header. Returns parsed JSON, or the Response when `raw` is set.
   */
  async request(method, path, { body, beta = true, raw = false, retries = 5 } = {}) {
    let refreshed = false;
    for (let attempt = 0; ; attempt++) {
      const headers = { authorization: `Bearer ${await this.bearer()}`, "anthropic-version": API_VERSION };
      if (beta) headers["anthropic-beta"] = BETA;
      if (body !== undefined) headers["content-type"] = "application/json";
      let res;
      try {
        res = await this.fetch(`${API}${path}`, {
          method, headers, body: body === undefined ? undefined : JSON.stringify(body),
        });
      } catch (error) {
        if (attempt >= retries) throw error;
        this.log(`${method} ${path}: ${error.message}; retrying`);
        await sleep(1000 * 2 ** attempt);
        continue;
      }
      if (res.status === 401 && !refreshed) {
        refreshed = true;
        await this.bearer(true);
        continue;
      }
      if ((res.status === 429 || res.status >= 500) && attempt < retries) {
        const after = Number(res.headers.get("retry-after"));
        await sleep(after > 0 ? after * 1000 : 1000 * 2 ** attempt);
        continue;
      }
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new ApiError(res.status, `${method} ${path}: HTTP ${res.status} ${text.slice(0, 500)}`);
      }
      return raw ? res : res.json();
    }
  }

  createSession(body) {
    return this.request("POST", "/v1/sessions", { body });
  }

  getSession(id) {
    return this.request("GET", `/v1/sessions/${id}`);
  }

  /**
   * Sends events, retrying network errors, 429 and 5xx twice. A retry after a send that did land can repeat an
   * answer; the API refuses the repeat with a 400, which is logged like any refused send. Returns false when the
   * events weren't accepted, and the caller decides whether to send them again.
   */
  async sendEvents(id, events, { retries = 2 } = {}) {
    try {
      await this.request("POST", `/v1/sessions/${id}/events`, { body: { events }, retries });
      return true;
    } catch (error) {
      this.log(`sending ${events.map((e) => e.type).join(", ")} failed: ${error.message}`);
      return false;
    }
  }

  /**
   * Events not seen before, oldest first (`order=asc`, by processed_at), only of `types` when given. Remembers the cursor of the last page it read, so each poll reads from
   * there rather than from the start. `seen` is a Set of event keys, updated here.
   */
  async newEvents(id, seen, keyOf, types = []) {
    const out = [];
    let page = this.lastPage?.[id] ?? null;
    for (let guard = 0; guard < 200; guard++) {
      const qs = new URLSearchParams({ limit: "100", order: "asc" });
      for (const t of types) qs.append("types[]", t);
      if (page) qs.set("page", page);
      let res;
      try {
        res = await this.request("GET", `/v1/sessions/${id}/events?${qs}`);
      } catch (error) {
        if (page && error.status === 400) {
          // A stale cursor: start again from the beginning; `seen` drops what was read already.
          page = null;
          this.lastPage = { ...this.lastPage, [id]: null };
          continue;
        }
        throw error;
      }
      for (const e of res.data ?? []) {
        const key = keyOf(e);
        if (seen.has(key)) continue;
        seen.add(key);
        out.push(e);
      }
      if (!res.next_page) {
        this.lastPage = { ...this.lastPage, [id]: page };
        break;
      }
      page = res.next_page;
    }
    return out;
  }

  /** Every file the session wrote to /mnt/session/outputs/ (the Files API, scoped to the session). */
  async listOutputFiles(id) {
    const files = [];
    let after = null;
    for (let guard = 0; guard < 50; guard++) {
      const qs = new URLSearchParams({ scope_id: id, limit: "100" });
      if (after) qs.set("after_id", after);
      const res = await this.request("GET", `/v1/files?${qs}`);
      files.push(...(res.data ?? []));
      if (!res.has_more || !res.last_id) break;
      after = res.last_id;
    }
    return files;
  }

  async downloadText(fileId) {
    const res = await this.request("GET", `/v1/files/${fileId}/content`, { beta: false, raw: true });
    return res.text();
  }
}
