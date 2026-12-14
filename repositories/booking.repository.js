import Booking from "../models/bookings.js";

export async function createBookingRepository(bookingData) {
  const booking = new Booking(bookingData);
  await booking.save();
  return booking;
}
