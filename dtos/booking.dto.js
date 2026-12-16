import { z } from "zod";

const coordinatesPointSchema = z.object(
  {
    latitude: z
      .number({
        required_error: "Latitude is required",
        invalid_type_error: "Latitude must be a number",
      })
      .min(-90, "Latitude must be between -90 and 90")
      .max(90, "Latitude must be between -90 and 90"),
    longitude: z
      .number({
        required_error: "Longitude is required",
        invalid_type_error: "Longitude must be a number",
      })
      .min(-180, "Longitude must be between -180 and 180")
      .max(180, "Longitude must be between -180 and 180"),
  },
  { required_error: "Coordinates are required" },
);

export function createObjectIdSchema(label = "ID") {
  return z
    .string({
      required_error: `${label} is required`,
      invalid_type_error: `${label} must be a string`,
    })
    .trim()
    .regex(/^[0-9a-fA-F]{24}$/, `Invalid ${label.toLowerCase()}`);
}

export const bookingIdSchema = createObjectIdSchema("Booking ID");

export const createBookingSchema = z.object({
  passenger: createObjectIdSchema("Passenger ID").optional(),
  source: coordinatesPointSchema,
  destination: coordinatesPointSchema,
});

export const bookingIdParamSchema = z.object({
  id: bookingIdSchema,
});

export class CreateBookingDto {
  constructor({ passenger, source, destination, fare }) {
    if (passenger) {
      this.passenger = passenger;
    }
    this.source = {
      latitude: source.latitude,
      longitude: source.longitude,
    };
    this.destination = {
      latitude: destination.latitude,
      longitude: destination.longitude,
    };
    if (typeof fare === "number") {
      this.fare = fare;
    }
  }
}

export function createBookingDto(payload) {
  const validated = createBookingSchema.parse(payload);
  return new CreateBookingDto(validated);
}

export function toBookingResponseDto(booking) {
  return {
    id: booking.id || booking._id?.toString(),
    passenger:
      booking.passenger?._id?.toString() ||
      booking.passenger?.toString() ||
      booking.passenger,
    driver:
      booking.driver?._id?.toString() ||
      booking.driver?.toString() ||
      booking.driver ||
      null,
    source: booking.source,
    destination: booking.destination,
    fare: booking.fare,
    distance: booking.distance,
    status: booking.status,
    feedback: booking.feedback,
    rating: booking.rating,
    createdAt: booking.createdAt,
    updatedAt: booking.updatedAt,
  };
}
