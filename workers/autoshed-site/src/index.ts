import { SITE_ORIGIN } from "./config";
import { countClick, looksAutomated, resolveLink } from "./links";
import { mailKeyStatus } from "./mail-status";
import { HOME_PAGE, ROBOTS_TXT } from "./page";

/** Sent with every response. The page has no scripts, so the policy allows none. */
const SECURITY_HEADERS: Record<string, string> = {
  "Content-Security-Policy":
    "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
};

const SITE_HOST = new URL(SITE_ORIGIN).hostname;

function respond(body: string | null, status: number, headers: Record<string, string> = {}): Response {
  return new Response(body, { status, headers: { ...SECURITY_HEADERS, ...headers } });
}

function notFound(): Response {
  return respond("Not found\n", 404, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
}

export async function handleRequest(request: Request, env: Env, ctx: ExecutionContext, now = new Date()): Promise<Response> {
  const url = new URL(request.url);

  // Any other host the Worker is reached on (hello.autoshed.app) goes to the site's root page.
  if (url.hostname !== SITE_HOST && url.hostname !== "localhost" && url.hostname !== "127.0.0.1") {
    return respond(null, 302, { Location: `${SITE_ORIGIN}/`, "Cache-Control": "public, max-age=300" });
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    return respond("Method not allowed\n", 405, { Allow: "GET, HEAD", "Content-Type": "text/plain; charset=utf-8" });
  }

  if (url.pathname === "/") {
    return respond(request.method === "HEAD" ? null : HOME_PAGE, 200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    });
  }

  if (url.pathname === "/robots.txt") {
    return respond(ROBOTS_TXT, 200, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" });
  }

  // Read by scripts/health-check.mjs.
  if (url.pathname === "/status/mail") {
    const headers = { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" };
    if (request.method === "HEAD") return respond(null, 200, headers);
    const status = mailKeyStatus(env.MAIL_STATUS);
    // A visitor who disconnects must not cut the check short: until it ends, the mail Worker answers "unknown".
    ctx.waitUntil(status);
    return respond(`${await status}\n`, 200, headers);
  }

  const link = resolveLink(url.pathname);
  if (link) {
    // Counting never delays or blocks the redirect.
    ctx.waitUntil(
      countClick(env.DB, link, looksAutomated(request), now).catch((error: unknown) => {
        console.error("click count failed", error instanceof Error ? error.message : String(error));
      }),
    );
    return respond(null, 302, { Location: link.location, "Cache-Control": "no-store" });
  }

  return notFound();
}

export default {
  fetch: (request, env, ctx) => handleRequest(request, env, ctx),
} satisfies ExportedHandler<Env>;
