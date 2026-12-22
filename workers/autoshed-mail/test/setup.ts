import { applyD1Migrations, type D1Migration } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { beforeEach, vi } from "vitest";

// Each test file gets its own storage, so apply the migrations for every file.
const { DB, TEST_MIGRATIONS } = env as Env & { TEST_MIGRATIONS: D1Migration[] };
await applyD1Migrations(DB, TEST_MIGRATIONS);

// Tests in one file share that storage: start each from empty tables. No test may reach Resend: a call it didn't
// answer itself fails.
beforeEach(async () => {
  await DB.batch([DB.prepare("DELETE FROM send_count"), DB.prepare("DELETE FROM key_status")]);
  vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("unexpected outbound call"));
});
