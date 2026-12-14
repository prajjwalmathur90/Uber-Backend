import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import { JWT_EXPIRES_IN, JWT_SECRET } from "../config/env.js";

const UNIT_SECONDS = {
  s: 1,
  m: 60,
  h: 3600,
  d: 86400,
};

function requireJwtSecret() {
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is missing in environment variables");
  }
  return JWT_SECRET;
}

export function getTokenTtlSeconds(decodedOrExpiresIn = JWT_EXPIRES_IN) {
  if (
    decodedOrExpiresIn &&
    typeof decodedOrExpiresIn === "object" &&
    typeof decodedOrExpiresIn.exp === "number"
  ) {
    return Math.max(1, decodedOrExpiresIn.exp - Math.floor(Date.now() / 1000));
  }

  if (typeof decodedOrExpiresIn === "number" && Number.isFinite(decodedOrExpiresIn)) {
    return Math.max(1, Math.floor(decodedOrExpiresIn));
  }

  const raw = String(decodedOrExpiresIn || JWT_EXPIRES_IN).trim();
  if (/^\d+$/.test(raw)) {
    return Math.max(1, Number(raw));
  }

  const match = raw.match(/^(\d+)([smhd])$/i);
  if (!match) {
    return 7 * UNIT_SECONDS.d;
  }

  const value = Number(match[1]);
  const unit = match[2].toLowerCase();
  return Math.max(1, value * UNIT_SECONDS[unit]);
}

export function signAuthToken({ userId, role, jti = crypto.randomUUID() }) {
  const token = jwt.sign({ sub: userId, userId, role, jti }, requireJwtSecret(), {
    expiresIn: JWT_EXPIRES_IN,
  });

  return {
    token,
    jti,
    ttlSeconds: getTokenTtlSeconds(JWT_EXPIRES_IN),
  };
}

export function verifyAuthToken(token) {
  return jwt.verify(token, requireJwtSecret());
}

export function getSessionKey(jti) {
  return `auth:session:${jti}`;
}
