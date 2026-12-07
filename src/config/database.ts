
import { Pool } from "pg";
import { env } from "./env";

// Create the PostgreSQL connection pool.
export const pool = new Pool({
  // Database connection information.
  host: env.db.host,
  port: env.db.port,
  user: env.db.user,
  password: env.db.password,
  database: env.db.database,

  // Maximum number of connections.
  max: 10,

  // Close an idle connection after 30 seconds.
  idleTimeoutMillis: 30000,

  // Stop waiting for a connection after 5 seconds.
  connectionTimeoutMillis: 5000,
});

// Handle unexpected errors from idle database connections.
pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL pool error:", error);
});
