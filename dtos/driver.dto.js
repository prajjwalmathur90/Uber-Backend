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

export function updateLocationDto(payload, driverId) {
  const validated = updateLocationSchema.parse(payload);
  return new UpdateLocationDto({
    driverId,
    latitude: validated.latitude,
    longitude: validated.longitude,
  });
}
