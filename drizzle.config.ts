import * as dotenv from "dotenv";
import type { Config } from "drizzle-kit";

dotenv.config(); // ✅ will now correctly load .env

const config: Config = {
  schema: "./src/db/schema",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL as string,
  },
};

export default config;
