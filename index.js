import express from "express";
import cors from "cors";
import dotenv from "dotenv";


dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Test route (VERY IMPORTANT)
app.get("/", (req, res) => {
  res.send("RNSync backend is running 🚀");
});

// Example notes route (optional)
app.get("/api/notes", (req, res) => {
  res.json({ message: "Notes API working" });
});
import Razorpay from "razorpay";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

app.post("/create-order", async (req, res) => {
  try {
    const { amount } = req.body;

    const order = await razorpay.orders.create({
      amount, // already in paise
      currency: "INR",
      receipt: "rnsync_" + Date.now(),
    });

    // 🔥 THIS IS WHAT FRONTEND NEEDS
    res.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Order creation failed" });
  }
});


// Port (Render uses process.env.PORT)
const PORT = process.env.PORT || 5000;

// IMPORTANT: 0.0.0.0 for Render
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
import crypto from "crypto";

app.post("/verify-payment", (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = req.body;

  const body =
    razorpay_order_id + "|" + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");

  if (expectedSignature === razorpay_signature) {
    res.json({ success: true });
  } else {
    res.status(400).json({ success: false });
  }
});
