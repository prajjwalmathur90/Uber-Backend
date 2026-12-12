import redis from "redis";

export const redisClient = redis.createClient();

redisClient.on("connect", () => {
  console.log("Connect to redis");
});

redisClient.on("error", (err) => {
  console.log("Redis connection error: ", err);
});

redisClient.connect();
