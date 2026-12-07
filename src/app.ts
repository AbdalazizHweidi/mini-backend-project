
import express from "express";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Hotel Management API is running",
  });
});

// Error handler must be registered after routes
app.use(errorHandler);

export default app;
