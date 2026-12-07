import { Router } from "express";
import { authenticate } from "../../middleware/authenticate";
import { authorize } from "../../middleware/authorize";
import { validate } from "../../middleware/validate";
import * as guestController from "./guest.controller";
import { createGuestSchema, updateGuestSchema } from "./guest.validation";

const router = Router();

router.use(authenticate);

router.get("/", guestController.getAll);
router.get("/:id", guestController.getOne);
router.post("/", validate(createGuestSchema), guestController.create);
router.patch("/:id", validate(updateGuestSchema), guestController.update);
router.delete(
  "/:id",
  authorize("Admin", "Manager"),
  guestController.remove,
);

export default router;