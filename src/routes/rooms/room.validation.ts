import { z } from "zod";

export const idSchema = z.string().regex(/^\d+$/).transform(Number).pipe(z.int32().positive());
export const createSchema = z.strictObject({
  room_number: z.string().trim().min(1),
  floor: z.int32(),
  room_type_id: z.int32().positive(),
});
export const updateSchema = createSchema.partial().refine(
  (body) => Object.keys(body).length > 0, "Provide at least one field to update"
);
export type RoomInput = z.infer<typeof createSchema>;

export const availabilitySchema = z.strictObject({
  check_in_date: z.iso.date(),
  check_out_date: z.iso.date(),
}).refine((dates) => dates.check_out_date > dates.check_in_date, {
  message: "Checkout must be after check-in",
  path: ["check_out_date"],
});

export type RoomUpdate = z.infer<typeof updateSchema>;
