
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

// Import error handling middleware
import { errorHandler } from "./middleware/errorHandler";

// Import feature routes
import reservationRoutes from "./routes/reservations/reservation.routes";
import guestRoutes from "./routes/guests/guest.routes";
import employeeRoutes from "./routes/employees/employee.routes";
import authRoutes from "./routes/auth/auth.routes";
import { roomRouter } from "./routes/rooms/room.routes";
import { roomTypeRouter } from "./routes/room-types/roomType.routes";

const app = express();

// =========================================
// Global Middleware
// =========================================

app.use(cors());
app.use(express.json());
app.use(cookieParser());

// =========================================
// Health Check
// =========================================

// Original health endpoint
app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "success",
    message: "Hotel Management API is running",
  });
});

// Other developer's health endpoint
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
  });
});

// =========================================
// API Routes
// =========================================

app.use("/api/reservations", reservationRoutes);
app.use("/api/guests", guestRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/rooms", roomRouter);
app.use("/api/room-types", roomTypeRouter);

// =========================================
// Error Handling
// Must be registered after all routes
// =========================================

app.use(errorHandler);

export default app;
