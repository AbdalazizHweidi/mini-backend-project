
import { pool } from "../../config/database";

// Get all payments
export const getAllPayments = async () => {
  const result = await pool.query(`
    SELECT
      p.payment_id,
      p.reservation_id,
      g.full_name AS guest_name,
      p.amount,
      p.payment_date,
      p.payment_method,
      p.payment_status
    FROM payments p
    JOIN reservations r
      ON p.reservation_id = r.reservation_id
    JOIN guests g
      ON r.guest_id = g.guest_id
    ORDER BY p.payment_id DESC
  `);

  return result.rows;
};

// Get one payment by ID
export const getPaymentById = async (paymentId: number) => {
  const result = await pool.query(
    `SELECT * FROM payments WHERE payment_id = $1`,
    [paymentId]
  );

  return result.rows[0] || null;
};

// Get all payments for one reservation
export const getPaymentsByReservationId = async (
  reservationId: number
) => {
  const result = await pool.query(
    `SELECT *
     FROM payments
     WHERE reservation_id = $1
     ORDER BY payment_date DESC`,
    [reservationId]
  );

  return result.rows;
};

// Create a payment
export const createPayment = async (
  reservationId: number,
  amount: number,
  paymentMethod: string
) => {
  const result = await pool.query(
    `INSERT INTO payments (
      reservation_id,
      amount,
      payment_method
    )
    VALUES ($1, $2, $3)
    RETURNING *`,
    [reservationId, amount, paymentMethod]
  );

  return result.rows[0];
};

// Update payment status
export const updatePaymentStatus = async (
  paymentId: number,
  paymentStatus: string
) => {
  const result = await pool.query(
    `UPDATE payments
     SET payment_status = $1
     WHERE payment_id = $2
     RETURNING *`,
    [paymentStatus, paymentId]
  );

  return result.rows[0] || null;
};
