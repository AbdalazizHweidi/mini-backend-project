import type { Request, Response, NextFunction } from "express";
import { HttpError } from "../errors/httpError";

export function authorize(...roles: string[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new HttpError(401, "Not authenticated"));
    }
    if (!roles.includes(req.user.role)) {
      return next(
        new HttpError(403, "You do not have permission to do this"),
      );
    }
    next();
  };
}