import { Router } from "express";
import { validate } from "../../middleware/validate";
import * as employeeController from "./employee.controller";
import {
  createEmployeeSchema,
  updateEmployeeSchema,
} from "./employee.validation";

const router = Router();

router.get("/", employeeController.getAll);
router.get("/:id", employeeController.getOne);
router.post("/", validate(createEmployeeSchema), employeeController.create);
router.patch(
  "/:id",
  validate(updateEmployeeSchema),
  employeeController.update,
);
router.delete("/:id", employeeController.remove);

export default router;