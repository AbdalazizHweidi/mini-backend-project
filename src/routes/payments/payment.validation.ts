
import { z } from "zod";

// Validate data when creating a payment
export const createPaymentSchema = z.object({
  reservation_id: z.number().int().positive(),

  amount: z.number().positive(),

  payment_method: z.enum([
    "Cash",
    "Card",
    "Bank Transfer",
  ]),
});

// Validate data when updating payment status
export const updatePaymentStatusSchema = z.object({
  payment_status: z.enum([
    "Pending",
    "Completed",
    "Failed",
    "Refunded",
  ]),
});
