import { z } from "zod";

export const registerSchema = z.object({
  employee_id: z.number().int().positive(),
  password: z.string().min(8),
  role: z.enum(["Admin", "Manager", "Receptionist"]),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;