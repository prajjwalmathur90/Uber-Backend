import { LocationService } from "../services/location.service.js";

const locationService = new LocationService();

function initSocket(io) {
  io.on("connection", (socket) => {
    console.log(`New socket connected: ${socket}`);

    socket.on("registerDriver", async ({ driverId }) => {
      if (!driverId) {
        return;
      }

      await locationService.setDriverSocket(driverId, socket);
      console.log(`Driver ${driverId} registered with socket ${socket.id}`);
    });

    socket.on("disconnect", async () => {
      const driverId = await locationService.deleteBySocketId(socket);
      console.log(`Driver ${driverId} disconnected from socket ${socket.id}`);
    });
  });
}

export default initSocket;
