import { z } from "zod";

export const createEmployeeSchema = z.object({
  full_name: z.string().min(1),
  phone: z.string().optional(),
  email: z.email(),
  job_position: z.string().min(1),
});

export const updateEmployeeSchema = createEmployeeSchema.partial();

export type CreateEmployeeInput = z.infer<typeof createEmployeeSchema>;
export type UpdateEmployeeInput = z.infer<typeof updateEmployeeSchema>;