import "dotenv/config";

export const PORT = process.env.PORT || 4000;
export const MONGODB_URI = process.env.MONGODB_URI;
export const REDIS_URI = process.env.REDIS_URI || "redis://127.0.0.1:6379";
export const JWT_SECRET = process.env.JWT_SECRET;
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";
export const COOKIE_NAME = process.env.COOKIE_NAME || "token";
export const NODE_ENV = process.env.NODE_ENV || "development";
export const SOCKET_URL = (
  process.env.SOCKET_URL || "http://localhost:4001"
).replace(/\/+$/, "");
