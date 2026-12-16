import express from "express";
import { getBookingByIdController } from "../controllers/booking.controller.js";
import { bookingIdParamSchema } from "../dtos/booking.dto.js";
import { authMiddleware } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";

const bookingRouter = express.Router();

bookingRouter.get(
  "/:id",
  authMiddleware,
  validate(bookingIdParamSchema, "params"),
  getBookingByIdController,
);

export default bookingRouter;
