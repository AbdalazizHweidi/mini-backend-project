import { Router } from "express";
import { validate } from "../../middleware/validate";
import * as guestController from "./guest.controller";
import { createGuestSchema, updateGuestSchema } from "./guest.validation";

const router = Router();

router.get("/", guestController.getAll);
router.get("/:id", guestController.getOne);
router.post("/", validate(createGuestSchema), guestController.create);
router.patch("/:id", validate(updateGuestSchema), guestController.update);
router.delete("/:id", guestController.remove);

export default router;