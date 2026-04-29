import express from "express";
import dotenv from "dotenv";
dotenv.config();

import cors from "cors";
import mongoose from "mongoose";

import authRoutes from "../routes/auth.js";
import expenseRoutes from "../routes/expenses.js";

const app = express();

// ---------------- Middleware ----------------
app.use(cors({ origin: "*" }));
app.use(express.json());

// ---------------- MongoDB Connection ----------------
const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  throw new Error("MONGO_URI not defined in environment variables");
}

mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ---------------- Routes ----------------
app.use("/auth", authRoutes);
app.use("/expenses", expenseRoutes);

// ---------------- Test Route ----------------
app.get("/", (req, res) => res.send("Expense Tracker API is running ✅"));

// ---------------- Start Server ----------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
