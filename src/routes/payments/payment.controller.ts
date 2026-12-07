
import { RequestHandler } from "express";
import { HttpError } from "../../errors/httpError";

import {
  listPayments,
  findPaymentById,
  listPaymentsByReservation,
  addPayment,
  editPaymentStatus,
} from "./payment.service";

// Validate URL IDs
const getId = (id: string | string[] | undefined): number => {
  if (typeof id !== "string") {
    throw new HttpError(400, "Invalid ID");
  }

  const parsedId = Number(id);

  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    throw new HttpError(400, "Invalid ID");
  }

  return parsedId;
};

// GET /api/payments
export const getPayments: RequestHandler = async (req, res) => {
  const payments = await listPayments();

  res.status(200).json({
    status: "success",
    data: payments,
  });
};

// GET /api/payments/:id
export const getPayment: RequestHandler = async (req, res) => {
  const id = getId(req.params.id);

  const payment = await findPaymentById(id);

  res.status(200).json({
    status: "success",
    data: payment,
  });
};

// GET /api/payments/reservation/:reservationId
export const getReservationPayments: RequestHandler = async (req, res) => {
  const reservationId = getId(req.params.reservationId);

  const payments = await listPaymentsByReservation(reservationId);

  res.status(200).json({
    status: "success",
    data: payments,
  });
};

// POST /api/payments
export const createPaymentController: RequestHandler = async (req, res) => {
  const payment = await addPayment(req.body);

  res.status(201).json({
    status: "success",
    data: payment,
  });
};

// PATCH /api/payments/:id/status
export const updatePaymentStatusController: RequestHandler = async (
  req,
  res
) => {
  const id = getId(req.params.id);

  const payment = await editPaymentStatus(id, req.body);

  res.status(200).json({
    status: "success",
    data: payment,
  });
};
