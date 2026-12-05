import { z } from "zod";

export const createGuestSchema = z.object({
  full_name: z.string().min(1),
  phone: z.string().min(1),
  email: z.email().optional(),
  nationality: z.string().optional(),
  passport_number: z.string().optional(),
});

export const updateGuestSchema = createGuestSchema.partial();
export type CreateGuestInput = z.infer<typeof createGuestSchema>;
export type UpdateGuestInput = z.infer<typeof updateGuestSchema>;