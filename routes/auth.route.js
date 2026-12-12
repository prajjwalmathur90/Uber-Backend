import { Router } from "express";
import { createUserController } from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validate.js";
import { createUserSchema } from "../dtos/user.dto.js";

export const authRouter = Router();

authRouter.post("/signup", validate(createUserSchema), createUserController);
