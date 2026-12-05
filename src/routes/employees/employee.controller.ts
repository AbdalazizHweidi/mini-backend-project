import type { Request, Response } from "express";
import { HttpError } from "../../errors/httpError";
import * as employeeService from "./employee.service";

function parseId(value: unknown): number {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    throw new HttpError(400, "Invalid employee id");
  }
  return id;
}

export async function getAll(_req: Request, res: Response) {
  const employees = await employeeService.getAllEmployees();
  res.json(employees);
}

export async function getOne(req: Request, res: Response) {
  const employee = await employeeService.getEmployeeById(
    parseId(req.params.id),
  );
  res.json(employee);
}

export async function create(req: Request, res: Response) {
  const employee = await employeeService.createEmployee(req.body);
  res.status(201).json(employee);
}

export async function update(req: Request, res: Response) {
  const employee = await employeeService.updateEmployee(
    parseId(req.params.id),
    req.body,
  );
  res.json(employee);
}

export async function remove(req: Request, res: Response) {
  await employeeService.deleteEmployee(parseId(req.params.id));
  res.status(204).send();
}