import { Router } from "express";
import {
  createUserController,
  loginUserController,
  logoutUserController,
} from "../controllers/auth.controller.js";
import { authMiddleware } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import { createUserSchema, loginUserSchema } from "../dtos/user.dto.js";

export const authRouter = Router();

authRouter.post("/signup", validate(createUserSchema), createUserController);
authRouter.post("/login", validate(loginUserSchema), loginUserController);
authRouter.post("/logout", authMiddleware, logoutUserController);
