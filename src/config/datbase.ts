import "dotenv/config";

import { Pool } from "pg";

function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

// Read and validate the PostgreSQL port.
const dbPort = Number(getRequiredEnv("DB_PORT"));

if (!Number.isInteger(dbPort) || dbPort < 1 || dbPort > 65535) {
  throw new Error("DB_PORT must be a valid port number.");
}

// Create a PostgreSQL connection pool.
export const pool = new Pool({

  // Database server address.
  host: getRequiredEnv("DB_HOST"),

  // PostgreSQL connection port.
  port: dbPort,

  // PostgreSQL username.
  user: getRequiredEnv("POSTGRES_USER"),

  // PostgreSQL password.
  password: getRequiredEnv("POSTGRES_PASSWORD"),

  // Database name.
  database: getRequiredEnv("POSTGRES_DB"),

  // Maximum number of connections managed by the pool.
  max: 10,

  // Close an idle connection after 30 seconds.
  idleTimeoutMillis: 30000,

  // Stop waiting for a connection after 5 seconds.
  connectionTimeoutMillis: 5000
});

// Handle unexpected errors from idle database connections.
pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL pool error:", error);
});