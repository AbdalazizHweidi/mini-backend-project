import { HttpError } from "../../errors/httpError";
import * as guestRepository from "./guest.repository";
import type { CreateGuestInput, UpdateGuestInput } from "./guest.validation";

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
  return guestRepository.create(input);
}

export async function updateGuest(id: number, input: UpdateGuestInput) {
  const guest = await guestRepository.update(id, input);
  if (!guest) {
    throw new HttpError(404, "Guest not found");
  }
  return guest;
}

export async function deleteGuest(id: number) {
  try {
    const deleted = await guestRepository.remove(id);
    if (!deleted) {
      throw new HttpError(404, "Guest not found");
    }
  } catch (err) {
    if ((err as { code?: string }).code === "23503") {
      throw new HttpError(
        409,
        "Cannot delete a guest who has reservations",
      );
    }
    throw err;
  }
}