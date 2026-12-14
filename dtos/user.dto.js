import { z } from "zod";

export const createUserSchema = z.object({
  name: z
    .string({ required_error: "Name is required" })
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name must be at most 80 characters"),
  email: z
    .string({ required_error: "Email is required" })
    .trim()
    .toLowerCase()
    .email("Invalid email address"),
  password: z
    .string({ required_error: "Password is required" })
    .min(6, "Password must be at least 6 characters"),
  role: z.enum(["driver", "passenger"]).optional().default("passenger"),
  location: z
    .object({
      type: z.literal("Point").optional().default("Point"),
      coordinates: z
        .tuple([
          z
            .number({ invalid_type_error: "Longitude must be a number" })
            .min(-180, "Longitude must be between -180 and 180")
            .max(180, "Longitude must be between -180 and 180"),
          z
            .number({ invalid_type_error: "Latitude must be a number" })
            .min(-90, "Latitude must be between -90 and 90")
            .max(90, "Latitude must be between -90 and 90"),
        ])
        .describe("Coordinates [longitude, latitude]")
        .optional()
        .default([0, 0]),
    })
    .optional()
    .default({ type: "Point", coordinates: [0, 0] }),
});

export class CreateUserDto {
  constructor({ name, email, password, role = "passenger", location }) {
    this.name = name;
    this.email = email;
    this.password = password;
    this.role = role;
    this.location = {
      type: location?.type || "Point",
      coordinates: location?.coordinates || [0, 0],
    };
  }
}

export function createUserDto(payload) {
  const validated = createUserSchema.parse(payload);
  return new CreateUserDto(validated);
}

export function toUserResponseDto(user) {
  return {
    id: user.id || user._id?.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    location: user.location,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

export const loginUserSchema = z.object({
  email: z
    .string({ required_error: "Email is required" })
    .trim()
    .toLowerCase()
    .email("Invalid email address"),
  password: z
    .string({ required_error: "Password is required" })
    .min(1, "Password is required"),
});

export function toAuthResponseDto(user, token) {
  return {
    user: toUserResponseDto(user),
    token,
  };
}
