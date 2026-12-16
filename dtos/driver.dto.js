import { z } from "zod";

export const updateLocationSchema = z.object({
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
});

export class UpdateLocationDto {
  constructor({ driverId, latitude, longitude }) {
    this.driverId = driverId;
    this.location = {
      type: "Point",
      coordinates: [longitude, latitude],
    };
  }
}

const objectIdSchema = z
  .string({
    required_error: "Booking ID is required",
    invalid_type_error: "Booking ID must be a string",
  })
  .trim()
  .regex(/^[0-9a-fA-F]{24}$/, "Invalid booking ID");

export const confirmBookingSchema = z
  .object({
    bookingId: objectIdSchema.optional(),
    rideId: objectIdSchema.optional(),
  })
  .refine((data) => Boolean(data.bookingId || data.rideId), {
    message: "Booking ID is required",
    path: ["bookingId"],
  })
  .transform((data) => ({
    bookingId: data.bookingId || data.rideId,
  }));

export function updateLocationDto(payload, driverId) {
  const validated = updateLocationSchema.parse(payload);
  return new UpdateLocationDto({
    driverId,
    latitude: validated.latitude,
    longitude: validated.longitude,
  });
}
