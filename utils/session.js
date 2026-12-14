import { redisClient } from "../config/redisClient.js";
import { toAuthResponseDto } from "../dtos/user.dto.js";
import { getSessionKey, signAuthToken } from "./jwt.js";

export async function createSessionForUser(user) {
  const userId = user.id || user._id.toString();
  const { token, jti, ttlSeconds } = signAuthToken({
    userId,
    role: user.role,
  });

  await redisClient.set(getSessionKey(jti), userId, { EX: ttlSeconds });

  return toAuthResponseDto(user, token);
}
