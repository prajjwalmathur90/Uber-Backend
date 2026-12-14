import { toBookingResponseDto } from "../dtos/booking.dto.js";
import { createBookingRepository } from "../repositories/booking.repository.js";
import { calculateDistanceKm } from "../utils/distance.js";

const BASIC_FARE = 100;
const RATE_PER_KM = 13;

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
