import * as repository from "./roomType.repository";
import { createSchema, idSchema, updateSchema } from "./roomType.validation";
import { HttpError } from "../../errors/httpError";

function requireRecord<T>(record: T | undefined): T {
  if (!record) {
    throw new HttpError(404, "Room type not found");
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
