import crypto from "crypto";

import PaymentService from "../services/PaymentService.js";

class PaymentController {
  async createOrder(req, res) {
    try {
      const order =
        await PaymentService.createOrder(5000);

      res.json(order);
    } catch (error) {
      console.log(error);

      res.status(500).json({
        success: false,
      });
    }
  }

  async verify(req, res) {
    try {
      const {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
        userId,
      } = req.body;

      const generatedSignature =
        crypto
          .createHmac(
            "sha256",
            process.env.RAZORPAY_SECRET
          )
          .update(
            razorpay_order_id +
              "|" +
              razorpay_payment_id
          )
          .digest("hex");

      if (
        generatedSignature ===
        razorpay_signature
      ) {
        global.io
          .to(userId)
          .emit("premium_unlocked");

        return res.json({
          success: true,
        });
      }

      return res.status(400).json({
        success: false,
      });
    } catch (error) {
      console.log(error);

      res.status(500).json({
        success: false,
      });
    }
  }
}

const paymentController =
  new PaymentController();

export default paymentController;