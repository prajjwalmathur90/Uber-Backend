import axios from "axios";
import { createBookingDto } from "../dtos/booking.dto.js";
import {
  createBookingService,
  findNearByDrivers,
  getBookingByIdService,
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

  try {
    const notificationResponse = await axios.post(
      `${SOCKET_URL}/api/notifications/notify`,
      {
        rideId: bookingId,
        rideInfo,
        driverIds,
      },
    );

    await locationService.storeNotifiedDrivers(bookingId, driverIds);
    console.log(notificationResponse.data);
  } catch (error) {
    console.error(`Failed to notify drivers:`, error);
  }

  return res.status(201).json({ status: "success", data: booking });
}

export async function getBookingByIdController(req, res) {
  const booking = await getBookingByIdService(req.params.id);

  return res.status(200).json({
    status: "success",
    data: booking,
  });
}
