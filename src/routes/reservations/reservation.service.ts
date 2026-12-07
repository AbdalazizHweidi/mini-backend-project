
import { HttpError } from "../../errors/httpError";
import {
  getAllReservations,
  getReservationById,
  createReservation,
  updateReservation,
  cancelReservation,
  checkInReservation,
  checkOutReservation
} from "./reservation.repository";

import {
  createReservationSchema,
  updateReservationSchema,
} from "./reservation.validation";

type CreateReservationData = {
  guest_id: number;
  room_id: number;
  check_in_date: string;
  check_out_date: string;
  number_of_guests: number;
  total_amount: number;
};

type UpdateReservationData = {
  check_in_date?: string;
  check_out_date?: string;
  number_of_guests?: number;
  total_amount?: number;
};

// Get all reservations
export const listReservations = async () => {
  return await getAllReservations();
};

// Get one reservation
export const findReservationById = async (id: number) => {
  const reservation = await getReservationById(id);

  if (!reservation) {
    throw new HttpError(404, "Reservation not found");
  }

  return reservation;
};

// Create a reservation
export const addReservation = async (
  data: CreateReservationData,
  employeeId: number
) => {
  const validatedData = createReservationSchema.parse(data);

  if (validatedData.check_out_date <= validatedData.check_in_date) {
    throw new HttpError(
      400,
      "Check-out date must be after check-in date"
    );
  }

  return await createReservation(
    validatedData.guest_id,
    validatedData.room_id,
    employeeId,
    validatedData.check_in_date,
    validatedData.check_out_date,
    validatedData.number_of_guests,
    validatedData.total_amount
  );
};

// Update a reservation
export const editReservation = async (
  id: number,
  data: UpdateReservationData
) => {
  const reservation = await findReservationById(id);

  if (reservation.status !== "Confirmed") {
    throw new HttpError(
      400,
      "Only confirmed reservations can be updated"
    );
  }

  const validatedData = updateReservationSchema.parse(data);

  const newCheckIn =
    validatedData.check_in_date ?? reservation.check_in_date;

  const newCheckOut =
    validatedData.check_out_date ?? reservation.check_out_date;

  if (newCheckOut <= newCheckIn) {
    throw new HttpError(
      400,
      "Check-out date must be after check-in date"
    );
  }

const updateData = {
  ...(validatedData.check_in_date !== undefined && {
    check_in_date: validatedData.check_in_date,
  }),
  ...(validatedData.check_out_date !== undefined && {
    check_out_date: validatedData.check_out_date,
  }),
  ...(validatedData.number_of_guests !== undefined && {
    number_of_guests: validatedData.number_of_guests,
  }),
  ...(validatedData.total_amount !== undefined && {
    total_amount: validatedData.total_amount,
  }),
};

const updated = await updateReservation(id, updateData);
  if (!updated) {
    throw new HttpError(404, "Reservation not found");
  }

  return updated;
};

// Cancel a reservation
export const removeReservation = async (id: number) => {
  const reservation = await findReservationById(id);

  if (reservation.status !== "Confirmed") {
    throw new HttpError(
      400,
      "Only confirmed reservations can be cancelled"
    );
  }

  return await cancelReservation(id);
};


// Check in a guest
export const checkInGuest = async (id: number) => {
  const reservation = await findReservationById(id);

  if (reservation.status !== "Confirmed") {
    throw new HttpError(
      400,
      "Only confirmed reservations can be checked in"
    );
  }

  const updated = await checkInReservation(id);

  if (!updated) {
    throw new HttpError(404, "Reservation not found");
  }

  return updated;
};

// Check out a guest
export const checkOutGuest = async (id: number) => {
  const reservation = await findReservationById(id);

  if (reservation.status !== "Checked In") {
    throw new HttpError(
      400,
      "Only checked-in reservations can be checked out"
    );
  }

  const updated = await checkOutReservation(id);

  if (!updated) {
    throw new HttpError(404, "Reservation not found");
  }

  return updated;
};