
import { RequestHandler } from "express";
import { HttpError } from "../../errors/httpError";

import {
  listReservations,
  findReservationById,
  addReservation,
  editReservation,
  removeReservation,
  checkInGuest,
  checkOutGuest,
} from "./reservation.service";

// Convert the URL ID into a valid positive number
const getReservationId = (id: string | string[] | undefined): number => {
  if (typeof id !== "string") {
    throw new HttpError(400, "Invalid reservation ID");
  }

  const reservationId = Number(id);

  if (!Number.isInteger(reservationId) || reservationId <= 0) {
    throw new HttpError(400, "Invalid reservation ID");
  }

  return reservationId;
};

// GET /api/reservations
export const getReservations: RequestHandler = async (req, res) => {
  const reservations = await listReservations();

  res.status(200).json({
    status: "success",
    data: reservations,
  });
};

// GET /api/reservations/:id
export const getReservation: RequestHandler = async (req, res) => {
  const id = getReservationId(req.params.id);

  const reservation = await findReservationById(id);

  res.status(200).json({
    status: "success",
    data: reservation,
  });
};

// POST /api/reservations //create reservations
export const createReservationController: RequestHandler = async (req, res) => {
  // The authentication middleware must set this value.
  const employeeId = res.locals.user?.employeeId;

  if (!employeeId) {
    throw new HttpError(401, "Authentication required");
  }

  const reservation = await addReservation(req.body, employeeId);

  res.status(201).json({
    status: "success",
    data: reservation,
  });
};

// PATCH /api/reservations/:id
export const updateReservationController: RequestHandler = async (req, res) => {
  const id = getReservationId(req.params.id);

  const reservation = await editReservation(id, req.body);

  res.status(200).json({
    status: "success",
    data: reservation,
  });
};

// PATCH /api/reservations/:id/cancel
export const cancelReservationController: RequestHandler = async (req, res) => {
  const id = getReservationId(req.params.id);

  const reservation = await removeReservation(id);

  res.status(200).json({
    status: "success",
    message: "Reservation cancelled successfully",
    data: reservation,
  });
};

// PATCH /api/reservations/:id/check-in
export const checkInController: RequestHandler = async (req, res) => {
  const id = getReservationId(req.params.id);

  const reservation = await checkInGuest(id);

  res.status(200).json({
    status: "success",
    message: "Guest checked in successfully",
    data: reservation,
  });
};

// PATCH /api/reservations/:id/check-out
export const checkOutController: RequestHandler = async (req, res) => {
  const id = getReservationId(req.params.id);

  const reservation = await checkOutGuest(id);

  res.status(200).json({
    status: "success",
    message: "Guest checked out successfully",
    data: reservation,
  });
};
