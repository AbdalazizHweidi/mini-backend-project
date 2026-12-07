import { HttpError } from "../../errors/httpError";
import * as guestRepository from "./guest.repository";
import type { CreateGuestInput, UpdateGuestInput } from "./guest.validation";

function isPgError(err: unknown, code: string): boolean {
  return (err as { code?: string }).code === code;
}

export async function getAllGuests() {
  return guestRepository.findAll();
}

export async function getGuestById(id: number) {
  const guest = await guestRepository.findById(id);
  if (!guest) {
    throw new HttpError(404, "Guest not found");
  }
  return guest;
}

export async function createGuest(input: CreateGuestInput) {
  try {
    return await guestRepository.create(input);
  } catch (err) {
    if (isPgError(err, "23505")) {
      throw new HttpError(409, "A guest with this passport number already exists");
    }
    throw err;
  }
}

export async function updateGuest(id: number, input: UpdateGuestInput) {
  try {
    const guest = await guestRepository.update(id, input);
    if (!guest) {
      throw new HttpError(404, "Guest not found");
    }
    return guest;
  } catch (err) {
    if (isPgError(err, "23505")) {
      throw new HttpError(409, "A guest with this passport number already exists");
    }
    throw err;
  }
}

export async function deleteGuest(id: number) {
  try {
    const deleted = await guestRepository.remove(id);
    if (!deleted) {
      throw new HttpError(404, "Guest not found");
    }
  } catch (err) {
    if (isPgError(err, "23503")) {
      throw new HttpError(409, "Cannot delete a guest who has reservations");
    }
    throw err;
  }
}