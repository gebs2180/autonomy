import { cloudflareTest, readD1Migrations } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    silent: "passed-only",
    // Code runs in workerd, with a real local D1 database per test file.
    logLevel: "error",
    include: ["test/**/*.test.ts"],
    setupFiles: ["./test/setup.ts"],
  },
  plugins: [
    cloudflareTest(async () => ({
      wrangler: { configPath: "./wrangler.jsonc" },
      miniflare: {
        bindings: { TEST_MIGRATIONS: await readD1Migrations("./migrations") },
        // Stands in for the shared mail Worker, under the name the local binding uses.
        workers: [
          {
            name: "autoshed-mail-local",
            modules: true,
            compatibilityDate: "2026-12-01",
            script: `import { WorkerEntrypoint } from "cloudflare:workers";
              export class MailStatus extends WorkerEntrypoint { keyStatus() { return "ok"; } }
              export default {};`,
          },
        ],
      },
    })),
  ],
});
