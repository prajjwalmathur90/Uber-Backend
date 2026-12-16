import express from "express";
import {
  updateLocation,
  confirmBooking,
} from "../controllers/driver.controller.js";
import {
  confirmBookingSchema,
  updateLocationSchema,
} from "../dtos/driver.dto.js";
import { authMiddleware, authorizeRoles } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";

const driverRouter = express.Router();

driverRouter.post(
  "/location",
  authMiddleware,
  authorizeRoles("driver"),
  validate(updateLocationSchema),
  updateLocation,
);

driverRouter.post(
  "/confirm",
  authMiddleware,
  authorizeRoles("driver"),
  validate(confirmBookingSchema),
  confirmBooking,
);

export default driverRouter;
