// Load environment variables from the root .env file.
import "dotenv/config";

// Import the configured Express application.
import app from "./app";

// Import the PostgreSQL connection pool.
import { pool } from "./config/datbase";

// Get the Express port from .env.
// Use 3000 if PORT is not provided.
const PORT = Number(process.env.PORT) || 3000;

// Function responsible for starting the backend.
async function startServer() {
  try {
    // Test the PostgreSQL connection before starting Express.
    const result = await pool.query("SELECT NOW()");

    console.log("PostgreSQL connected successfully!");
    console.log("Database time:", result.rows[0].now);

    // Start the Express server.
    app.listen(PORT, () => {
      console.log(`Hotel Management API running on port ${PORT}`);
    });

  } catch (error) {
    // Handle database connection or startup errors.
    console.error("Failed to start the server:", error);

    // Close database connections.
    await pool.end();

    // Mark the process as failed.
    process.exitCode = 1;
  }
}

// Execute the startup function.
void startServer();
