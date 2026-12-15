import { toUserResponseDto } from "../dtos/user.dto.js";
import { findAllUsers, findUserById } from "../repositories/user.repository.js";

export async function getAllUsersService(filter = {}) {
  const users = await findAllUsers(filter);
  return users.map(toUserResponseDto);
}

export async function getUserByIdService(id) {
  const user = await findUserById(id);
  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return toUserResponseDto(user);
}
