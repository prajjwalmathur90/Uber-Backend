import express from "express";
import { PORT } from "./config/env.js";

const app = express();

app.get("/health", (_req, res) => {
  res.json({
    status: "ok!",
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`Server is listening on: ${PORT}`);
});
