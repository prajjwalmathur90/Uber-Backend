import express from "express";
import { updateLocation } from "../controllers/driver.controller.js";
import { updateLocationSchema } from "../dtos/driver.dto.js";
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

export default driverRouter;
