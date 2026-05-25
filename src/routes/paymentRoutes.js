import express from "express";

import PaymentController from "../controllers/PaymentController.js";

const router = express.Router();

router.post(
  "/create-order",
  (req, res) =>
    PaymentController.createOrder(req, res)
);

router.post("/verify", (req, res) =>
  PaymentController.verify(req, res)
);

export default router;