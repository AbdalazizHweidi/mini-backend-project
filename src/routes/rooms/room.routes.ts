import { Router } from "express";
import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import * as controller from "./room.controller";
import { HttpError } from "../../errors/httpError";

export const roomRouter = Router();
roomRouter.get("/", controller.list);
roomRouter.get("/available", controller.available);
roomRouter.get("/:id", controller.find);
roomRouter.post("/", controller.create);
roomRouter.patch("/:id", controller.update);
roomRouter.delete("/:id", controller.remove);

const handleError: ErrorRequestHandler = (error, _req, _res, next) => {
  if (error instanceof ZodError) {
    const message = error.issues[0]?.message ?? "Invalid input";
    return next(new HttpError(400, message));
  }

  if (error.code === "23505") {
    return next(new HttpError(409, "Room number already exists"));
  }

  if (error.code === "23503" || error.code === "23001") {
    return next(new HttpError(409, "Operation conflicts with a related record"));
  }

  return next(error);
};
roomRouter.use(handleError);
