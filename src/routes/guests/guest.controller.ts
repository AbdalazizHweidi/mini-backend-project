import type { Request, Response } from "express";
import { HttpError } from "../../errors/httpError";
import * as guestService from "./guest.service";

function parseId(value: unknown): number {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    throw new HttpError(400, "Invalid guest id");
  }
  return id;
}

export async function getAll(_req: Request, res: Response) {
  const guests = await guestService.getAllGuests();
  res.json(guests);
}

export async function getOne(req: Request, res: Response) {
  const guest = await guestService.getGuestById(parseId(req.params.id));
  res.json(guest);
}

export async function create(req: Request, res: Response) {
  const guest = await guestService.createGuest(req.body);
  res.status(201).json(guest);
}

export async function update(req: Request, res: Response) {
  const guest = await guestService.updateGuest(
    parseId(req.params.id),
    req.body,
  );
  res.json(guest);
}

export async function remove(req: Request, res: Response) {
  await guestService.deleteGuest(parseId(req.params.id));
  res.status(204).send();
}