import { COOKIE_NAME } from "../config/env.js";
import { redisClient } from "../config/redisClient.js";
import { findUserById } from "../repositories/user.repository.js";
import { getSessionKey, verifyAuthToken } from "../utils/jwt.js";

function createAuthError(message) {
  const error = new Error(message);
  error.statusCode = 401;
  return error;
}

function extractToken(req) {
  const cookieToken = req.cookies?.[COOKIE_NAME];
  if (cookieToken) {
    return cookieToken;
  }

  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.slice(7).trim();
  }

  return null;
}

export async function authMiddleware(req, _res, next) {
  const token = extractToken(req);
  if (!token) {
    throw createAuthError("Authentication token missing");
  }

  const decoded = verifyAuthToken(token);
  const userId = decoded.userId || decoded.sub;
  if (!userId || !decoded.jti) {
    throw createAuthError("Invalid authentication token");
  }

  const activeSession = await redisClient.get(getSessionKey(decoded.jti));
  if (!activeSession) {
    throw createAuthError("Session expired or logged out");
  }

  const user = await findUserById(userId);
  if (!user) {
    throw createAuthError("User not found");
  }

  req.user = user;
  req.auth = {
    jti: decoded.jti,
    role: decoded.role,
  };

  return next();
}

export function authorizeRoles(...allowedRoles) {
  return (req, _res, next) => {
    const role = req.user?.role || req.auth?.role;
    if (!role || !allowedRoles.includes(role)) {
      const error = new Error("Forbidden: insufficient permissions");
      error.statusCode = 403;
      throw error;
    }

    return next();
  };
}
