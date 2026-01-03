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
app.post("/create-order", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Canteen reached backend 🎉",
    body: req.body,
  });
});

// Port (Render uses process.env.PORT)
const PORT = process.env.PORT || 5000;

// IMPORTANT: 0.0.0.0 for Render
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
