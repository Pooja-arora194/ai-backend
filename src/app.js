import express from "express";
import cors from "cors";

import aiRoutes from "./routes/aiRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);

app.use("/ai", aiRoutes);

app.use("/payment", paymentRoutes);

export default app;