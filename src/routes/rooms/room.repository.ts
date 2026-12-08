import { pool } from "../../config/database";
import type { RoomInput, RoomUpdate } from "./room.validation";

export async function list() {
  return (await pool.query("SELECT * FROM rooms ORDER BY room_id")).rows;
}

export async function find(id: number) {
  const result = await pool.query("SELECT * FROM rooms WHERE room_id = $1", [id]);
  return result.rows[0];
}

export async function create(body: RoomInput) {
  const result = await pool.query(
    "INSERT INTO rooms (room_number, floor, room_type_id) VALUES ($1, $2, $3) RETURNING *",
    [body.room_number, body.floor, body.room_type_id]
  );
  return result.rows[0];
}

export async function update(id: number, body: RoomUpdate) {
  const columns = ["room_number", "floor", "room_type_id"] as const;
  const fields = columns.filter((key) => body[key] !== undefined);
  const assignments = fields.map((key, i) => `${key} = $${i + 2}`);
  const result = await pool.query(
    `UPDATE rooms SET ${assignments.join(", ")} WHERE room_id = $1 RETURNING *`,
    [id, ...fields.map((key) => body[key])]
  );
  return result.rows[0];
}

export async function remove(id: number) {
  const result = await pool.query("DELETE FROM rooms WHERE room_id = $1 RETURNING room_id", [id]);
  return result.rows[0];
}

export async function available(checkIn: string, checkOut: string) {
  const result = await pool.query(
    `SELECT r.* FROM rooms r
     WHERE NOT EXISTS (
       SELECT 1 FROM reservations b
       WHERE b.room_id = r.room_id AND b.status IN ('Confirmed', 'Checked In')
         AND b.check_in_date < $2::date AND b.check_out_date > $1::date
     ) ORDER BY r.room_id`,
    [checkIn, checkOut]
  );
  return result.rows;
}
