import axios from "axios";
import { SOCKET_URL } from "../config/env.js";
import {
  assignDriver,
  updateLocationService,
} from "../services/driver.service.js";
import LocationService from "../services/location.service.js";

const locationService = new LocationService();

export async function updateLocation(req, res) {
  const { latitude, longitude } = req.body;
  const driverId = req.user.id || req.user._id.toString();

  await updateLocationService(driverId, latitude, longitude);

  return res.status(200).json({
    status: "success",
    message: "Location updated successfully",
  });
}

export async function confirmBooking(req, res) {
  const { bookingId } = req.body;
  const driverId = req.user.id || req.user._id.toString();

  const booking = await assignDriver(bookingId, driverId);

  const notifiedDrivers = await locationService.getNotifiedDrivers(bookingId);
  const otherDriverIds = notifiedDrivers.filter((id) => id !== driverId);
  console.log("Notified drivers: ", notifiedDrivers);

  try {
    const notificationResponse = await axios.post(
      `${SOCKET_URL}/api/notifications/remove-notification`,
      {
        rideId: bookingId,
        driverId,
        driverIds: otherDriverIds,
      },
    );

    console.log(notificationResponse.data);
  } catch (error) {
    console.log("Failed to remove ride notification: ", error);
  }

  return res.status(200).json({
    status: "success",
    message: "Booking confirmed",
    data: booking,
  });
}
