import "dotenv/config";
import { drizzle, createPool } from "drizzle-orm/postgres";

export const pool = createPool({
  url: process.env.DATABASE_URL!,
  max: 10,
  idleTimeoutMillis: 30000,
});
export const db = drizzle({ client: pool });
