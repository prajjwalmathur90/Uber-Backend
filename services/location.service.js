import redisClient from "../config/redisClient.js";

export class LocationService {
  async addDriver(driverId, latitude, longitude) {
    await redisClient.sendCommand([
      "GEOADD",
      "drivers",
      longitude.toString(),
      latitude.toString(),
      driverId.toString(),
    ]);
  }
}
