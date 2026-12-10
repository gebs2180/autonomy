import { defineConfig } from "drizzle-kit";

/**
 * drizzle-kit only generates SQL migration files (`npm.cmd run db:generate`). Wrangler applies them, so no database
 * credentials are needed. `out` must match `migrations_dir` in wrangler.jsonc.
 */
export default defineConfig({
  dialect: "sqlite",
  schema: "./src/schema.ts",
  out: "./migrations",
  casing: "snake_case",
  strict: true,
  verbose: true,
});
