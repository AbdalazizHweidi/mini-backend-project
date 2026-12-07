
import { HttpError } from "../../errors/httpError";

import {
  getAllPayments,
  getPaymentById,
  getPaymentsByReservationId,
  createPayment,
  updatePaymentStatus,
} from "./payment.repository";

import {
  createPaymentSchema,
  updatePaymentStatusSchema,
} from "./payment.validation";

// Get all payments
export const listPayments = async () => {
  return await getAllPayments();
};

// Get one payment
export const findPaymentById = async (id: number) => {
  const payment = await getPaymentById(id);

  if (!payment) {
    throw new HttpError(404, "Payment not found");
  }

  return payment;
};

// Get payments for one reservation
export const listPaymentsByReservation = async (
  reservationId: number
) => {
  return await getPaymentsByReservationId(reservationId);
};

// Create a payment
export const addPayment = async (data: unknown) => {
  const validatedData = createPaymentSchema.parse(data);

  return await createPayment(
    validatedData.reservation_id,
    validatedData.amount,
    validatedData.payment_method
  );
};

// Update payment status
export const editPaymentStatus = async (
  id: number,
  data: unknown
) => {
  await findPaymentById(id);

  const validatedData = updatePaymentStatusSchema.parse(data);

  const updatedPayment = await updatePaymentStatus(
    id,
    validatedData.payment_status
  );

  if (!updatedPayment) {
    throw new HttpError(404, "Payment not found");
  }

  return updatedPayment;
};
