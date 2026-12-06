import { Router } from "express";
import { authenticate } from "../../middleware/authenticate";
import { authorize } from "../../middleware/authorize";
import { validate } from "../../middleware/validate";
import * as employeeController from "./employee.controller";
import {
  createEmployeeSchema,
  updateEmployeeSchema,
} from "./employee.validation";

const router = Router();

router.use(authenticate);

router.get("/", authorize("Admin", "Manager"), employeeController.getAll);
router.get("/:id", authorize("Admin", "Manager"), employeeController.getOne);
router.post(
  "/",
  authorize("Admin"),
  validate(createEmployeeSchema),
  employeeController.create,
);
router.patch(
  "/:id",
  authorize("Admin"),
  validate(updateEmployeeSchema),
  employeeController.update,
);
router.delete("/:id", authorize("Admin"), employeeController.remove);

export default router;