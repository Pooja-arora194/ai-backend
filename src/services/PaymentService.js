import dotenv from "dotenv";
dotenv.config();
import Razorpay from "razorpay";

console.log("RAZORPAY_KEY_ID:", process.env.RAZORPAY_KEY_ID);
console.log("RAZORPAY_SECRET:", process.env.RAZORPAY_SECRET);

class PaymentService {
    constructor() {
      this.razorpay = new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_SECRET,
      });
    }
  
    async createOrder(amount) {
      try {
        const options = {
          amount: amount * 100, // paise
          currency: "INR",
          receipt: `receipt_${Date.now()}`,
        };
  
        const order =
          await this.razorpay.orders.create(
            options
          );
  
        return order;
      } catch (error) {
        console.log(
          "RAZORPAY CREATE ORDER ERROR:",
          error
        );
  
        throw error;
      }
    }
  }
  

export default new PaymentService();