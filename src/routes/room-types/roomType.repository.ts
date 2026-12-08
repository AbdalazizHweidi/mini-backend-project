import { pool } from "../../config/database";
import type { RoomTypeInput, RoomTypeUpdate } from "./roomType.validation";

export async function list() {
  return (await pool.query("SELECT * FROM room_types ORDER BY room_type_id")).rows;
}

export async function find(id: number) {
  const result = await pool.query("SELECT * FROM room_types WHERE room_type_id = $1", [id]);
  return result.rows[0];
}

export async function create(body: RoomTypeInput) {
  const result = await pool.query(
    "INSERT INTO room_types (type_name, capacity, base_price, description) VALUES ($1, $2, $3, $4) RETURNING *",
    [body.type_name, body.capacity, body.base_price, body.description]
  );
  return result.rows[0];
}

export async function update(id: number, body: RoomTypeUpdate) {
  const columns = ["type_name", "capacity", "base_price", "description"] as const;
  const fields = columns.filter((key) => body[key] !== undefined);
  const assignments = fields.map((key, i) => `${key} = $${i + 2}`);
  const result = await pool.query(
    `UPDATE room_types SET ${assignments.join(", ")} WHERE room_type_id = $1 RETURNING *`,
    [id, ...fields.map((key) => body[key])]
  );
  return result.rows[0];
}

export async function remove(id: number) {
  const result = await pool.query("DELETE FROM room_types WHERE room_type_id = $1 RETURNING room_type_id", [id]);
  return result.rows[0];
}
