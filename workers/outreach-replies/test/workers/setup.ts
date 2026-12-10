import { applyD1Migrations, type D1Migration } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { beforeEach } from "vitest";

// Each test file gets its own storage, so apply the migrations for every file.
const { DB, TEST_MIGRATIONS } = env as Env & { TEST_MIGRATIONS: D1Migration[] };
await applyD1Migrations(DB, TEST_MIGRATIONS);

// Tests in one file share that storage: start each from empty tables.
beforeEach(async () => {
  await DB.batch(["inbound_message", "send", "suppression", "digest"].map((table) => DB.prepare(`DELETE FROM ${table}`)));
});
