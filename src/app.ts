import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { errorHandler } from "./middleware/errorHandler";
import guestRoutes from "./routes/guests/guest.routes";
import employeeRoutes from "./routes/employees/employee.routes";
import authRoutes from "./routes/auth/auth.routes";

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});
app.use("/api/guests", guestRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/auth", authRoutes);
app.use(errorHandler);

export default app;