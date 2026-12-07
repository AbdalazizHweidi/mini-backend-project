
// Import the configured Express application.
import app from "./app";

// Import centralized environment configuration.
import { env } from "./config/env";

// Import the PostgreSQL connection pool.
import { pool } from "./config/database";

// Function responsible for starting the backend.
async function startServer() {
  try {
    // Test the PostgreSQL connection before starting Express.
    const result = await pool.query("SELECT NOW()");

    console.log("PostgreSQL connected successfully!");
    console.log("Database time:", result.rows[0].now);

    // Start the Express server.
    app.listen(env.port, () => {
      console.log(
        `Hotel Management API running on port ${env.port}`
      );
    });

  } catch (error) {
    // Handle database connection or startup errors.
    console.error("Failed to start the server:", error);

    // Close database connections.
    try {
      await pool.end();
    } catch (closeError) {
      console.error("Failed to close database pool:", closeError);
    }

    // Mark the process as failed.
    process.exitCode = 1;
  }
}

// Execute the startup function.
void startServer();
