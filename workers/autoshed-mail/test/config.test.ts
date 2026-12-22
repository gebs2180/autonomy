import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

import wranglerConfig from "../wrangler.jsonc?raw";

/** wrangler.jsonc without comments and trailing commas. No string in it contains "//" except the schema path. */
const config = JSON.parse(
  wranglerConfig
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/,(\s*[}\]])/g, "$1"),
) as Record<string, unknown> & { env: Record<string, Record<string, unknown>> };

describe("no public address and no Cron Trigger", () => {
  it.each([
    ["local", config],
    ["production", config.env.production ?? {}],
  ])("%s", (_name, block) => {
    expect(block.workers_dev).toBe(false);
    expect(block.preview_urls).toBe(false);
    for (const key of ["route", "routes", "triggers"]) expect(block).not.toHaveProperty(key);
    expect(block.secrets).toEqual({ required: ["RESEND_API_KEY"] });
  });

  it("answers 404 to anything that does arrive over HTTP", async () => {
    const response = await exports.default.fetch("https://autoshed-mail.example/");
    expect(response.status).toBe(404);
  });
});
