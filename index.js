import express from "express";
import cookieParser from "cookie-parser";
import { PORT, MONGODB_URI } from "./config/env.js";
import { connectDB } from "./config/db.js";
import { connectRedis } from "./config/redisClient.js";
import { authRouter } from "./routes/auth.route.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { notFound } from "./middlewares/notFound.js";
import cors from "cors";
import passengerRouter from "./routes/passenger.route.js";
import driverRouter from "./routes/driver.route.js";
import userRouter from "./routes/user.route.js";
import bookingRouter from "./routes/booking.route.js";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: ["http://localhost:4001"],
    credentials: true,
  }),
);

app.get("/health", (_req, res) => {
  res.json({
    status: "ok!",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/auth", authRouter);
app.use("/api/passengers", passengerRouter);
app.use("/api/drivers", driverRouter);
app.use("/api/users", userRouter);
app.use("/api/bookings", bookingRouter);

app.use(notFound);
app.use(errorHandler);

async function startServer() {
  try {
    await connectDB(MONGODB_URI);
    await connectRedis();
    app.listen(PORT, () => {
      console.log(`Server is listening on: ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

startServer();
