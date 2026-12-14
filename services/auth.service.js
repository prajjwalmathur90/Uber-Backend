import {
  createUser,
  findUserByEmail,
  findUserByEmailWithPassword,
} from "../repositories/user.repository.js";
import { redisClient } from "../config/redisClient.js";
import { comparePassword } from "../utils/password.js";
import { getSessionKey } from "../utils/jwt.js";
import { createSessionForUser } from "../utils/session.js";

export async function createUserService(userDto) {
  const existingUser = await findUserByEmail(userDto.email);
  if (existingUser) {
    const error = new Error("User with this email already exists");
    error.statusCode = 409;
    throw error;
  }

  const createdUser = await createUser(userDto);
  return createSessionForUser(createdUser);
}

export async function loginUserService({ email, password }) {
  const user = await findUserByEmailWithPassword(email);
  if (!user || !(await comparePassword(password, user.password))) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  return createSessionForUser(user);
}

export async function logoutUserService(sessionId) {
  await redisClient.del(getSessionKey(sessionId));
}
