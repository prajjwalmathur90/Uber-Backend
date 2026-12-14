import { createUserDto } from "../dtos/user.dto.js";
import {
  createUserService,
  loginUserService,
  logoutUserService,
} from "../services/auth.service.js";
import { clearAuthCookie, setAuthCookie } from "../utils/cookie.js";

export async function createUserController(req, res) {
  const userDto = createUserDto(req.body);
  const data = await createUserService(userDto);
  setAuthCookie(res, data.token);

  return res.status(201).json({
    success: true,
    message: "User created successfully",
    data,
  });
}

export async function loginUserController(req, res) {
  const data = await loginUserService(req.body);
  setAuthCookie(res, data.token);

  return res.status(200).json({
    success: true,
    message: "Logged in successfully",
    data,
  });
}

export async function logoutUserController(req, res) {
  await logoutUserService(req.auth.jti);
  clearAuthCookie(res);

  return res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
}
