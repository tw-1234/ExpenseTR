import express from "express";
import Expense from "../models/Expense.js";

const router = express.Router();

// ---------------- Add Expense ----------------
router.post("/", async (req, res) => {
  try {
    const { userId, category, amount, note, date } = req.body;

    if (!userId || !category || !amount) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const expense = new Expense({
      userId,
      category,
      amount,
      note: note || "",
      date: date ? new Date(date) : new Date(),
    });

    const savedExpense = await expense.save();
    res.status(201).json(savedExpense);
  } catch (err) {
    console.error("POST /expenses error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ---------------- Get Expenses by User ----------------
router.get("/:userId", async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.params.userId }).sort({ date: -1 });
    res.status(200).json(expenses);
  } catch (err) {
    console.error("GET /expenses error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
