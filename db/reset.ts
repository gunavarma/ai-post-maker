import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import "dotenv/config";

async function resetDb() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not defined");
  }

  const connection = postgres(process.env.DATABASE_URL, { max: 1 });

  console.log("🗑️  Dropping existing tables...");

  // Drop in reverse order of dependencies
  await connection`DROP TABLE IF EXISTS "posts" CASCADE`;
  await connection`DROP TABLE IF EXISTS "social_accounts" CASCADE`;
  await connection`DROP TABLE IF EXISTS "brands" CASCADE`;
  await connection`DROP TABLE IF EXISTS "users" CASCADE`;
  // Also drop drizzle migrations table to ensure fresh start
  await connection`DROP TABLE IF EXISTS "__drizzle_migrations" CASCADE`;

  console.log("✅ Tables dropped.");

  await connection.end();
  process.exit(0);
}

resetDb().catch((err) => {
  console.error("❌ Reset failed");
  console.error(err);
  process.exit(1);
});
