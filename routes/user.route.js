import { Router } from "express";
import {
  getAllUsersController,
  getUserByIdController,
} from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.js";

const userRouter = Router();

userRouter.get("/", authMiddleware, getAllUsersController);
userRouter.get("/:id", authMiddleware, getUserByIdController);

export default userRouter;
