import { Router } from "express";
import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import * as controller from "./roomType.controller";
import { HttpError } from "../../errors/httpError";
import { authenticate } from "../../middleware/authenticate";
import { authorize } from "../../middleware/authorize";

export const roomTypeRouter = Router();
roomTypeRouter.get("/", controller.list);

roomTypeRouter.get("/:id", controller.find);
roomTypeRouter.post("/", authenticate, authorize("Admin"), controller.create);
roomTypeRouter.patch("/:id", authenticate, authorize("Admin"), controller.update);
roomTypeRouter.delete("/:id", authenticate, authorize("Admin"), controller.remove);

const handleError: ErrorRequestHandler = (error, _req, _res, next) => {
  if (error instanceof ZodError) {
    const message = error.issues[0]?.message ?? "Invalid input";
    return next(new HttpError(400, message));
  }

  if (error.code === "23505") {
    return next(new HttpError(409, "Room type name already exists"));
  }

  if (error.code === "23503" || error.code === "23001") {
    return next(new HttpError(409, "Operation conflicts with a related record"));
  }

  return next(error);
};
roomTypeRouter.use(handleError);
