import type { Request, Response } from "express";
import { HttpError } from "../../errors/httpError";
import * as authService from "./auth.service";

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
};

export async function register(req: Request, res: Response) {
  const user = await authService.register(req.body);
  res.status(201).json(user);
}

export async function login(req: Request, res: Response) {
  const { token, user } = await authService.login(req.body);
  res.cookie("token", token, cookieOptions);
  res.json({ user });
}

export function logout(_req: Request, res: Response) {
  res.clearCookie("token", cookieOptions);
  res.status(204).send();
}

export async function me(req: Request, res: Response) {
  if (!req.user) {
    throw new HttpError(401, "Not authenticated");
  }
  const user = await authService.getMe(req.user.userId);
  res.json(user);
}