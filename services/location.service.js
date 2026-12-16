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

  async getDriversWithRadius(longitude, latitude, radius) {
    return await redisClient.sendCommand([
      "GEORADIUS",
      "drivers",
      longitude.toString(),
      latitude.toString(),
      radius.toString(),
      "km",
      "WITHCOORD",
    ]);
  }

  async setDriverSocket(driverId, socketId) {
    await redisClient.set(`driver:${driverId}`, socketId);
  }

  async getDriverSocket(driverId) {
    return await redisClient.get(`driver:${driverId}`);
  }

  async deleteDriverSocket(driverId) {
    await redisClient.del(`driver:${driverId}`);
  }

  async deleteBySocketId(socketId) {
    await this.deleteDriverSocket(redisClient.get(socketId));
  }

  async storeNotifiedDrivers(bookingId, driverIds) {
    for (const driverId of driverIds) {
      const addedCount = await redisClient.sAdd(
        `notifiedDrivers:${bookingId}`,
        driverId,
      );
      console.log(
        `Added driver ${driverId} to the set for booking ${bookingId}, result: ${addedCount}`,
      );
    }
  }

  async getNotifiedDrivers(bookingId) {
    return await redisClient.sMembers(`notifiedDrivers:${bookingId}`);
  }
}

export default LocationService;
