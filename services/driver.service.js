import { toBookingResponseDto } from "../dtos/booking.dto.js";
import {
  assignPendingBookingRepository,
  findBookingByIdRepository,
} from "../repositories/booking.repository.js";
import { updateUserRepository } from "../repositories/user.repository.js";
import { LocationService } from "./location.service.js";

const locationService = new LocationService();

export async function updateLocationService(driverId, latitude, longitude) {
  const lat = parseFloat(latitude);
  const lon = parseFloat(longitude);

  await Promise.all([
    locationService.addDriver(driverId, lat, lon),
    updateUserRepository(driverId, {
      location: {
        type: "Point",
        coordinates: [lon, lat],
      },
    }),
  ]);
}

export async function assignDriver(bookingId, driverId) {
  const booking = await assignPendingBookingRepository(bookingId, driverId);
  if (!booking) {
    const existingBooking = await findBookingByIdRepository(bookingId);
    if (!existingBooking) {
      const error = new Error("Booking not found");
      error.statusCode = 404;
      throw error;
    }

    const error = new Error("Booking has already been accepted or closed");
    error.statusCode = 409;
    throw error;
  }

  return toBookingResponseDto(booking);
}
