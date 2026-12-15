import { updateLocationService } from "../services/driver.service.js";

export async function updateLocation(req, res) {
  const { latitude, longitude } = req.body;
  const driverId = req.user.id || req.user._id.toString();

  await updateLocationService(driverId, latitude, longitude);

  return res.status(200).json({
    status: "success",
    message: "Location updated successfully",
  });
}
