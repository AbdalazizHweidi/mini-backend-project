import type { Request, Response } from "express";
import * as service from "./room.service";

export async function list(_req: Request, res: Response) {
  res.json(await service.list());
}

export async function find(req: Request, res: Response) {
  res.json(await service.find(req.params.id));
}

export async function create(req: Request, res: Response) {
  res.status(201).json(await service.create(req.body));
}

export async function update(req: Request, res: Response) {
  res.json(await service.update(req.params.id, req.body));
}

export async function remove(req: Request, res: Response) {
  await service.remove(req.params.id);
  res.sendStatus(204);
}

export async function available(req: Request, res: Response) {
  res.json(await service.available(req.query));
}
