
import type { ErrorRequestHandler } from "express";
import { HttpError } from "../errors/httpError";

export const errorHandler: ErrorRequestHandler = (
  error,
  _req,
  res,
  _next
) => {
  // Log the error for debugging.
  console.error(error);

  // Handle errors with a specific HTTP status code.
  if (error instanceof HttpError) {
    res.status(error.statusCode).json({
      status: "error",
      message: error.message,
    });
    return;
  }

  // Handle unexpected errors.
  res.status(500).json({
    status: "error",
    message: "Internal server error",
  });
};
