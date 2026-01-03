import cors from "cors";
const express = require("express");
const Razorpay = require("razorpay");
const crypto = require("crypto");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

/* 🔐 LIVE RAZORPAY KEYS */
const RAZORPAY_KEY_ID = "rzp_live_RwkGFPfgCBQPEf";
const RAZORPAY_KEY_SECRET = "epQr36G3H5IXb4KytU71GsAp";

const razorpay = new Razorpay({
  key_id: RAZORPAY_KEY_ID,
  key_secret: RAZORPAY_KEY_SECRET,
});

/* ========== CREATE ORDER ========== */
app.post("/create-order", async (req, res) => {
  try {
    const { amount } = req.body;

    const order = await razorpay.orders.create({
      amount,
      currency: "INR",
      receipt: "rnsync_" + Date.now(),
    });

    res.json(order);
  } catch (err) {
    console.error("❌ Order creation error:", err);
    res.status(500).json({ error: "Order creation failed" });
  }
});

/* ========== VERIFY PAYMENT ========== */
app.post("/verify-payment", (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = req.body;

  const body = razorpay_order_id + "|" + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac("sha256", RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");

  if (expectedSignature === razorpay_signature) {
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});

/* ========== START SERVER ========== */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
