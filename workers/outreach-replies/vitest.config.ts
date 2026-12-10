import { cloudflareTest, readD1Migrations } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

/**
 * Fake, test-only values. They replace whatever is in .dev.vars, so tests never use real addresses or keys. Nothing
 * reaches Resend: digest tests pass their own fetch stub.
 */
const TEST_SECRETS = {
  FORWARD_TO: "inbox@example.test",
  DIGEST_TO: "inbox@example.test",
  RESEND_API_KEY: "",
};

export default defineConfig({
  test: {
    silent: "passed-only",
    projects: [
      {
        // Code that runs in workerd, with a real local D1 database per test file.
        logLevel: "error",
        plugins: [
          cloudflareTest(async () => ({
            wrangler: { configPath: "./wrangler.jsonc" },
            miniflare: {
              bindings: {
                ...TEST_SECRETS,
                TEST_MIGRATIONS: await readD1Migrations("./migrations"),
              },
            },
          })),
        ],
        test: {
          name: "workers",
          include: ["test/workers/**/*.test.ts"],
          setupFiles: ["./test/workers/setup.ts"],
        },
      },
      {
        // The record-sends script, in Node.
        test: {
          name: "node",
          include: ["test/node/**/*.test.mjs"],
          environment: "node",
        },
      },
    ],
  },
});
