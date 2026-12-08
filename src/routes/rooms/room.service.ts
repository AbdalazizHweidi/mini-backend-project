import * as repository from "./room.repository";
import { createSchema, idSchema, updateSchema, availabilitySchema } from "./room.validation";
import { HttpError } from "../../errors/httpError";

function requireRecord<T>(record: T | undefined): T {
  if (!record) {
  throw new HttpError(404, "Room not found");
}
  return record;
}

export const list = repository.list;

export async function find(id: unknown) {
  return requireRecord(await repository.find(idSchema.parse(id)));
}

export async function create(body: unknown) {
  return repository.create(createSchema.parse(body));
}

export async function update(id: unknown, body: unknown) {
  return requireRecord(await repository.update(idSchema.parse(id), updateSchema.parse(body)));
}

export async function remove(id: unknown) {
  requireRecord(await repository.remove(idSchema.parse(id)));
}

export async function available(query: unknown) {
  const dates = availabilitySchema.parse(query);
  return repository.available(dates.check_in_date, dates.check_out_date);
}
