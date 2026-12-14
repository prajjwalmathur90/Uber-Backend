import { COOKIE_NAME, NODE_ENV } from "../config/env.js";
import { getTokenTtlSeconds } from "./jwt.js";

function baseCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: NODE_ENV === "production",
    path: "/",
  };
}

export function setAuthCookie(res, token) {
  res.cookie(COOKIE_NAME, token, {
    ...baseCookieOptions(),
    maxAge: getTokenTtlSeconds() * 1000,
  });
}

export function clearAuthCookie(res) {
  res.clearCookie(COOKIE_NAME, baseCookieOptions());
}
