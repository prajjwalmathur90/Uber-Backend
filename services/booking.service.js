import { toBookingResponseDto } from "../dtos/booking.dto.js";
import {
  createBookingRepository,
  findBookingByIdRepository,
} from "../repositories/booking.repository.js";
import { calculateDistanceKm } from "../utils/distance.js";
import { LocationService } from "./location.service.js";

const BASIC_FARE = 100;
const RATE_PER_KM = 13;

const locationService = new LocationService();

export async function createBookingService(createBookingDto) {
  const distance = calculateDistanceKm(
    createBookingDto.source,
    createBookingDto.destination,
  );
  const fare = Number((BASIC_FARE + distance * RATE_PER_KM).toFixed(2));

  const bookingData = {
    ...createBookingDto,
    fare,
    status: "pending",
    distance,
  };

  const booking = await createBookingRepository(bookingData);
  return toBookingResponseDto(booking);
}

export async function findNearByDrivers(location, radius = 5) {
  const longitude = parseFloat(location.longitude);
  const latitude = parseFloat(location.latitude);

  const radiusKm = parseFloat(radius);

  const nearByDrivers = await locationService.getDriversWithRadius(
    longitude,
    latitude,
    radiusKm,
  );
  return nearByDrivers;
}

export async function getBookingByIdService(bookingId) {
  const booking = await findBookingByIdRepository(bookingId);
  if (!booking) {
    const error = new Error("Booking not found");
    error.statusCode = 404;
    throw error;
  }

  return toBookingResponseDto(booking);
}
