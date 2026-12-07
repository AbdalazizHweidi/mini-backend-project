import { pool } from "../../config/database";
import type {
  CreateEmployeeInput,
  UpdateEmployeeInput,
} from "./employee.validation";

export interface Employee {
  employee_id: number;
  full_name: string;
  phone: string | null;
  email: string;
  job_position: string;
}

export async function findAll(): Promise<Employee[]> {
  const result = await pool.query<Employee>(
    "SELECT * FROM employees ORDER BY employee_id",
  );
  return result.rows;
}

export async function findById(id: number): Promise<Employee | undefined> {
  const result = await pool.query<Employee>(
    "SELECT * FROM employees WHERE employee_id = $1",
    [id],
  );
  return result.rows[0];
}

export async function create(input: CreateEmployeeInput): Promise<Employee> {
  const result = await pool.query<Employee>(
    `INSERT INTO employees (full_name, phone, email, job_position)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [input.full_name, input.phone ?? null, input.email, input.job_position],
  );
  return result.rows[0] as Employee;
}

export async function update(
  id: number,
  input: UpdateEmployeeInput,
): Promise<Employee | undefined> {
  const columns = ["full_name", "phone", "email", "job_position"] as const;

  const sets: string[] = [];
  const values: unknown[] = [];

  for (const column of columns) {
    const value = input[column];
    if (value !== undefined) {
      values.push(value);
      sets.push(`${column} = $${values.length}`);
    }
  }

  if (sets.length === 0) {
    return findById(id);
  }

  values.push(id);
  const result = await pool.query<Employee>(
    `UPDATE employees SET ${sets.join(", ")}
     WHERE employee_id = $${values.length}
     RETURNING *`,
    values,
  );
  return result.rows[0];
}

export async function remove(id: number): Promise<boolean> {
  const result = await pool.query(
    "DELETE FROM employees WHERE employee_id = $1",
    [id],
  );
  return (result.rowCount ?? 0) > 0;
}