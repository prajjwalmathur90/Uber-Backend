import {
  createUser,
  findUserByEmail,
} from "../repositories/user.repository.js";
import { toUserResponseDto } from "../dtos/user.dto.js";

export async function createUserService(userDto) {
  const existingUser = await findUserByEmail(userDto.email);

  if (existingUser) {
    const error = new Error("User with this email already exists");
    error.statusCode = 409;
    throw error;
  }

  const createdUser = await createUser(userDto);
  return toUserResponseDto(createdUser);
}
