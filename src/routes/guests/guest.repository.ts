import { pool } from "../../config/database";
import type { CreateGuestInput, UpdateGuestInput } from "./guest.validation";

export interface Guest {
  guest_id: number;
  full_name: string;
  email: string | null;
  phone: string;
  nationality: string | null;
  passport_number: string | null;
}

export async function findAll(): Promise<Guest[]> {
  const result = await pool.query<Guest>(
    "SELECT * FROM guests ORDER BY guest_id",
  );
  return result.rows;
}

export async function findById(id: number): Promise<Guest | undefined> {
  const result = await pool.query<Guest>(
    "SELECT * FROM guests WHERE guest_id = $1",
    [id],
  );
  return result.rows[0];
}

export async function create(input: CreateGuestInput): Promise<Guest> {
  const result = await pool.query<Guest>(
    `INSERT INTO guests (full_name, email, phone, nationality, passport_number)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [
      input.full_name,
      input.email ?? null,
      input.phone,
      input.nationality ?? null,
      input.passport_number ?? null,
    ],
  );
  return result.rows[0] as Guest;
}

export async function update(
  id: number,
  input: UpdateGuestInput,
): Promise<Guest | undefined> {
  const columns = [
    "full_name",
    "email",
    "phone",
    "nationality",
    "passport_number",
  ] as const;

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
  const result = await pool.query<Guest>(
    `UPDATE guests SET ${sets.join(", ")}
     WHERE guest_id = $${values.length}
     RETURNING *`,
    values,
  );
  return result.rows[0];
}

export async function remove(id: number): Promise<boolean> {
  const result = await pool.query("DELETE FROM guests WHERE guest_id = $1", [
    id,
  ]);
  return (result.rowCount ?? 0) > 0;
}