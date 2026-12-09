
import { Router } from "express";
import { authenticate } from "../../middleware/authenticate";

import {
  getReservations,
  getReservation,
  createReservationController,
  updateReservationController,
  cancelReservationController,
  checkInController,
checkOutController,
} from "./reservation.controller";

const router = Router();

// GET /api/reservations
router.get("/", getReservations);

// POST /api/reservations / for create a new one
router.post("/", authenticate, createReservationController);

// PATCH /api/reservations/:id
router.patch("/:id", updateReservationController);

// PATCH /api/reservations/:id/cancel
router.patch("/:id/cancel", cancelReservationController);

router.patch("/:id/check-in", checkInController);
router.patch("/:id/check-out", checkOutController);

// GET /api/reservations/:id
router.get("/:id", getReservation);

export default router;
