import axios from "axios";
import { createBookingDto } from "../dtos/booking.dto.js";
import {
  createBookingService,
  findNearByDrivers,
} from "../services/booking.service.js";
import { SOCKET_URL } from "../config/env.js";
import { LocationService } from "../services/location.service.js";

const locationService = new LocationService();

export async function createBookingController(req, res) {
  const bookingDto = createBookingDto({
    ...req.body,
    passenger: req.user.id || req.user._id.toString(),
  });
  const booking = await createBookingService(bookingDto);

  const nearByDrivers = await findNearByDrivers(bookingDto.source);
  const driverIds = nearByDrivers.map((driver) => driver[0]);

  console.log("Drivers Id", driverIds);

  const rideInfo = {
    source: booking.source,
    destination: booking.destination,
    passengerId: req.user.id || req.user._id.toString(),
    distance: booking.distance,
    fare: booking.fare,
    pickupTime: new Date().toISOString(),
  };

  const bookingId = booking.id || booking._id?.toString();
  const socketBaseUrl = SOCKET_URL.replace(/\/+$/, "");

  try {
    const notificationResponse = await axios.post(
      `${socketBaseUrl}/api/notifications/notify`,
      {
        rideId: bookingId,
        rideInfo,
        driverIds,
      },
    );

    await locationService.storeNotifiedDrivers(bookingId, driverIds);
    console.log("Notification Send Successfully", notificationResponse.data);
  } catch (error) {
    console.error(`Failed to notify drivers:`, error);
  }

  return res.status(201).json({ status: "success", data: booking });
}
