import express from "express";
import { authMiddleware } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import { createBookingSchema } from "../dtos/booking.dto.js";
import { createBookingController } from "../controllers/booking.controller.js";

const passengerRouter = express.Router();

passengerRouter.post(
  "/booking",
  authMiddleware,
  validate(createBookingSchema),
  createBookingController,
);

export default passengerRouter;
