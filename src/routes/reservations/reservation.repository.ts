
import { pool } from "../../config/database";

// Get all reservations
export const getAllReservations = async () => {
  const result = await pool.query(`
    SELECT
      r.reservation_id,
      r.guest_id,
      g.full_name AS guest_name,
      r.room_id,
      rm.room_number,
      r.employee_id,
      r.reservation_date,
      r.check_in_date,
      r.check_out_date,
      r.number_of_guests,
      r.total_amount,
      r.status
    FROM reservations r
    JOIN guests g ON r.guest_id = g.guest_id
    JOIN rooms rm ON r.room_id = rm.room_id
    ORDER BY r.reservation_id DESC
  `);

  return result.rows;
};

// Get one reservation by ID
export const getReservationById = async (reservationId: number) => {
  const result = await pool.query(
    `
      SELECT *
      FROM reservations
      WHERE reservation_id = $1
    `,
    [reservationId]
  );

  return result.rows[0] || null;
};

// Create a reservation
export const createReservation = async (
  guestId: number,
  roomId: number,
  employeeId: number,
  checkInDate: string,
  checkOutDate: string,
  numberOfGuests: number,
  totalAmount: number
) => {
  const result = await pool.query(
    `
      INSERT INTO reservations (
        guest_id,
        room_id,
        employee_id,
        check_in_date,
        check_out_date,
        number_of_guests,
        total_amount
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `,
    [
      guestId,
      roomId,
      employeeId,
      checkInDate,
      checkOutDate,
      numberOfGuests,
      totalAmount,
    ]
  );

  return result.rows[0];
};

// Update a reservation
export const updateReservation = async (
  reservationId: number,
  data: {
    check_in_date?: string;
    check_out_date?: string;
    number_of_guests?: number;
    total_amount?: number;
  }
) => {
  const fields = Object.keys(data) as (keyof typeof data)[];

  if (fields.length === 0) {
    return null;
  }

  const values = fields.map((field) => data[field]);
  const setClause = fields
    .map((field, index) => `${field} = $${index + 1}`)
    .join(", ");

  const result = await pool.query(
    `
      UPDATE reservations
      SET ${setClause}
      WHERE reservation_id = $${fields.length + 1}
      RETURNING *
    `,
    [...values, reservationId]
  );

  return result.rows[0] || null;
};

// Cancel a reservation
export const cancelReservation = async (reservationId: number) => {
  const result = await pool.query(
    `
      UPDATE reservations
      SET status = 'Cancelled'
      WHERE reservation_id = $1
      RETURNING *
    `,
    [reservationId]
  );

  return result.rows[0] || null;
};

// Check in a guest
export const checkInReservation = async (reservationId: number) => {
  const result = await pool.query(
    `UPDATE reservations
     SET status = 'Checked In'
     WHERE reservation_id = $1
     RETURNING *`,
    [reservationId]
  );

  return result.rows[0] || null;
};

// Check out a guest
export const checkOutReservation = async (reservationId: number) => {
  const result = await pool.query(
    `UPDATE reservations
     SET status = 'Checked Out'
     WHERE reservation_id = $1
     RETURNING *`,
    [reservationId]
  );

  return result.rows[0] || null;
};
