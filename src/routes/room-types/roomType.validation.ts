import { z } from "zod";

export const idSchema = z.string().regex(/^\d+$/).transform(Number).pipe(z.int32().positive());
export const createSchema = z.strictObject({
  type_name: z.string().trim().min(1),
  capacity: z.int32().positive(),
  base_price: z.number().nonnegative().max(99999999.99).multipleOf(0.01),
  description: z.string().nullable().optional(),
});
export const updateSchema = createSchema.partial().refine(
  (body) => Object.keys(body).length > 0, "Provide at least one field to update"
);
export type RoomTypeInput = z.infer<typeof createSchema>;

export type RoomTypeUpdate = z.infer<typeof updateSchema>;
