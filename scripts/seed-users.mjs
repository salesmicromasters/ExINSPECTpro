// NexusFM AI — Seed Demo Users (Idempotent, scrypt-hashed passwords)
// Usage: node scripts/seed-users.mjs
// Default local dev password: process.env.DEMO_USER_PASSWORD || "NexusFM@2026"

import process from "node:process";
import crypto from "node:crypto";
import dotenv from "dotenv";
import pg from "pg";

dotenv.config();

const ENTERPRISE_ID = "00000000-0000-0000-0000-000000000001";
const DEMO_PASSWORD = process.env.DEMO_USER_PASSWORD || "NexusFM@2026";

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

const DEMO_USERS = [
  { email: "admin@nexusfm.local", name: "Vikram Sharma", title: "System Administrator", role: "admin" },
  { email: "fm@nexusfm.local", name: "Priya Nair", title: "Facility Manager", role: "facility-manager" },
  { email: "fire@nexusfm.local", name: "Col. Rajesh Verma", title: "Fire Safety Manager", role: "fire-safety-manager" },
  { email: "ehs@nexusfm.local", name: "Ananya Iyer", title: "EHS Manager", role: "ehs-manager" },
  { email: "tech@nexusfm.local", name: "Kenji Tanaka", title: "Field Technician", role: "technician" },
  { email: "auditor@nexusfm.local", name: "Dr. Arvind Menon", title: "Independent Auditor", role: "auditor" },
  { email: "exec@nexusfm.local", name: "Siddharth Malhotra", title: "Chief Risk Officer", role: "executive" },
];

async function main() {
  if (!process.env.DATABASE_URL) {
    console.error("[seed-users] DATABASE_URL is not set.");
    process.exit(1);
  }

  const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();

  try {
    await client.query("BEGIN");
    const passwordHash = hashPassword(DEMO_PASSWORD);

    for (const u of DEMO_USERS) {
      const userRes = await client.query(
        `INSERT INTO users (enterprise_id, email, full_name, password_hash, job_title)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (email) DO UPDATE SET full_name = EXCLUDED.full_name
         RETURNING id`,
        [ENTERPRISE_ID, u.email, u.name, passwordHash, u.title]
      );
      const userId = userRes.rows[0].id;

      const roleRes = await client.query(
        "SELECT id FROM roles WHERE enterprise_id = $1 AND code = $2",
        [ENTERPRISE_ID, u.role]
      );
      if (roleRes.rows[0]) {
        await client.query(
          `INSERT INTO user_roles (user_id, role_id)
           VALUES ($1, $2)
           ON CONFLICT DO NOTHING`,
          [userId, roleRes.rows[0].id]
        );
      }
      console.log(`[seed-users] Ready: ${u.email} (${u.role})`);
    }

    await client.query("COMMIT");
    console.log("[seed-users] Demo users seeded successfully.");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error("[seed-users] FAILED:", err);
  process.exit(1);
});
