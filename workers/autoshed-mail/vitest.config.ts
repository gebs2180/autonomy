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
        // A made-up key: it replaces any local one, and tests answer every Resend call themselves.
        bindings: { TEST_MIGRATIONS: await readD1Migrations("./migrations"), RESEND_API_KEY: "re_testOnlyNotARealKey" },
      },
    })),
  ],
});
