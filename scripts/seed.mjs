// NexusFM AI — PostgreSQL Seed Runner (Idempotent)
// Usage: node scripts/seed.mjs
// Requires: `DATABASE_URL` in .env and `npm install pg`

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import dotenv from "dotenv";

dotenv.config();

async function main() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    console.error(
      "[seed] ERROR: DATABASE_URL is not set. Configure it in .env before seeding."
    );
    process.exit(1);
  }

  let pg;
  try {
    pg = await import("pg");
  } catch {
    console.error(
      "[seed] ERROR: Package 'pg' is not installed yet. Run: npm install pg @types/pg"
    );
    process.exit(1);
  }

  const client = new pg.default.Client({ connectionString: databaseUrl });
  await client.connect();

  try {
    const seedDir = path.resolve(process.cwd(), "db", "seed");
    const files = fs
      .readdirSync(seedDir)
      .filter((f) => f.endsWith(".sql"))
      .sort();

    for (const file of files) {
      const sql = fs.readFileSync(path.join(seedDir, file), "utf8");
      console.log(`[seed] Running: ${file}`);
      await client.query(sql);
      console.log(`[seed] Completed: ${file}`);
    }

    console.log("[seed] Seed complete.");
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error("[seed] FAILED:", err);
  process.exit(1);
});
