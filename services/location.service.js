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
    const id = String(driverId);
    const sid = String(socketId);
    const previousSocketId = await redisClient.get(`driver:${id}`);

    if (previousSocketId && previousSocketId !== sid) {
      await redisClient.del(`socket:${previousSocketId}`);
    }

    await Promise.all([
      redisClient.set(`driver:${id}`, sid),
      redisClient.set(`socket:${sid}`, id),
    ]);
  }

  async getDriverSocket(driverId) {
    return await redisClient.get(`driver:${String(driverId)}`);
  }

  async deleteDriverSocket(driverId) {
    const id = String(driverId);
    const socketId = await redisClient.get(`driver:${id}`);
    const keysToDelete = socketId
      ? [`driver:${id}`, `socket:${socketId}`]
      : [`driver:${id}`];

    await redisClient.del(keysToDelete);
  }

  async deleteBySocketId(socketId) {
    const sid = String(socketId);
    const driverId = await redisClient.get(`socket:${sid}`);
    if (!driverId) return null;

    const currentSocketId = await redisClient.get(`driver:${driverId}`);
    const keysToDelete =
      currentSocketId === sid
        ? [`driver:${driverId}`, `socket:${sid}`]
        : [`socket:${sid}`];

    await redisClient.del(keysToDelete);
    return driverId;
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
