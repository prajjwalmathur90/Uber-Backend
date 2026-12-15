import { updateUserRepository } from "../repositories/user.repository.js";
import { LocationService } from "./location.service.js";

const locationService = new LocationService();

export async function updateLocationService(driverId, latitude, longitude) {
  const lat = parseFloat(latitude);
  const lon = parseFloat(longitude);

  await Promise.all([
    locationService.addDriver(driverId, lat, lon),
    updateUserRepository(driverId, {
      location: {
        type: "Point",
        coordinates: [lon, lat],
      },
    }),
  ]);
}
