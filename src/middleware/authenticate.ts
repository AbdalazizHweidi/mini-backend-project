import type { Request, Response, NextFunction } from "express";
import { HttpError } from "../errors/httpError";
import { verifyToken, type TokenPayload } from "../utils/jwt";


declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload;
    }
  }
}

export function authenticate(
  req: Request,
  _res: Response,
  next: NextFunction,
) {
  const header = req.headers.authorization;
  const bearer = header?.startsWith("Bearer ") ? header.slice(7) : undefined;
  const token = req.cookies?.token ?? bearer;

  if (!token) {
    return next(new HttpError(401, "Not authenticated"));
  }

  try {
    req.user = verifyToken(token);
    next();
  } catch {
    next(new HttpError(401, "Invalid or expired token"));
  }
}