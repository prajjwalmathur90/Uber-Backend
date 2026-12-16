import Booking from "../models/bookings.js";

export async function createBookingRepository(bookingData) {
  const booking = new Booking(bookingData);
  await booking.save();
  return booking;
}

export async function findBookingByIdRepository(bookingId) {
  return await Booking.findById(bookingId);
}

export async function updateBookingRepository(bookingId, data) {
  return await Booking.findByIdAndUpdate(
    bookingId,
    { $set: data },
    { new: true, runValidators: true },
  );
}

export async function assignPendingBookingRepository(bookingId, driverId) {
  return await Booking.findOneAndUpdate(
    { _id: bookingId, status: "pending", driver: null },
    { $set: { driver: driverId, status: "accepted" } },
    { new: true, runValidators: true },
  );
}
