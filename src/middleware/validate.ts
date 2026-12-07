import type { Request, Response, NextFunction } from "express";
import type { ZodType } from "zod";
import { HttpError } from "../errors/httpError";

export function validate(schema: ZodType) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const message = result.error.issues
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join(", ");
      return next(new HttpError(400, message));
    }

    req.body = result.data;
    next();
  };
}