
import { z } from "zod";

export const createReservationSchema = z.object({
  guest_id: z.number().int().positive(),

  room_id: z.number().int().positive(),

  check_in_date: z.string().date(),

  check_out_date: z.string().date(),

  number_of_guests: z.number().int().positive(),

  total_amount: z.number().nonnegative(),
});

export const updateReservationSchema = z.object({
  check_in_date: z.string().date().optional(),

  check_out_date: z.string().date().optional(),

  number_of_guests: z.number().int().positive().optional(),

  total_amount: z.number().nonnegative().optional(),
});
