import { HttpError } from "../../errors/httpError";
import * as employeeRepository from "./employee.repository";
import type {
  CreateEmployeeInput,
  UpdateEmployeeInput,
} from "./employee.validation";

function isPgError(err: unknown, code: string): boolean {
  return (err as { code?: string }).code === code;
}

export async function getAllEmployees() {
  return employeeRepository.findAll();
}

export async function getEmployeeById(id: number) {
  const employee = await employeeRepository.findById(id);
  if (!employee) {
    throw new HttpError(404, "Employee not found");
  }
  return employee;
}

export async function createEmployee(input: CreateEmployeeInput) {
  try {
    return await employeeRepository.create(input);
  } catch (err) {
    if (isPgError(err, "23505")) {
      throw new HttpError(409, "An employee with this email already exists");
    }
    throw err;
  }
}

export async function updateEmployee(id: number, input: UpdateEmployeeInput) {
  try {
    const employee = await employeeRepository.update(id, input);
    if (!employee) {
      throw new HttpError(404, "Employee not found");
    }
    return employee;
  } catch (err) {
    if (isPgError(err, "23505")) {
      throw new HttpError(409, "An employee with this email already exists");
    }
    throw err;
  }
}

export async function deleteEmployee(id: number) {
  try {
    const deleted = await employeeRepository.remove(id);
    if (!deleted) {
      throw new HttpError(404, "Employee not found");
    }
  } catch (err) {
    if (isPgError(err, "23503")) {
      throw new HttpError(
        409,
        "Cannot delete an employee who has reservations or a user account",
      );
    }
    throw err;
  }
}