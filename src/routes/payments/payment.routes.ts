
import { Router } from "express";

import {
  getPayments,
  getPayment,
  getReservationPayments,
  createPaymentController,
  updatePaymentStatusController,
} from "./payment.controller";

const router = Router();

// GET /api/payments
router.get("/", getPayments);

// IMPORTANT: Keep this before /:id
// GET /api/payments/reservation/:reservationId
router.get("/reservation/:reservationId", getReservationPayments);

// GET /api/payments/:id
router.get("/:id", getPayment);

// POST /api/payments
router.post("/", createPaymentController);

// PATCH /api/payments/:id/status
router.patch("/:id/status", updatePaymentStatusController);

export default router;
