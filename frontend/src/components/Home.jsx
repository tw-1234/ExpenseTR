import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useExpenses } from "../context/ExpensesContext";
import "./Home.css";

export default function Home() {
  const { user } = useAuth();
  const { expenses, addExpense } = useExpenses();

  const [spentToday, setSpentToday] = useState(0);
  const [avgSpending, setAvgSpending] = useState(0);
  const [spentThisMonth, setSpentThisMonth] = useState(0);
  const [dominantCategory, setDominantCategory] = useState("...");
  const [showForm, setShowForm] = useState(false);
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [note, setNote] = useState("");

  // ---------------- Metrics ----------------
  const updateMetrics = (data) => {
    const today = new Date().toDateString();

    const todaySpent = data
      .filter((e) => new Date(e.date).toDateString() === today)
      .reduce((sum, e) => sum + e.amount, 0);

    const monthSpent = data
      .filter(
        (e) =>
          new Date(e.date).getMonth() === new Date().getMonth() &&
          new Date(e.date).getFullYear() === new Date().getFullYear()
      )
      .reduce((sum, e) => sum + e.amount, 0);

    const avg = data.reduce((sum, e) => sum + e.amount, 0) / (data.length || 1);

    const categories = data.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {});

    const dominant = Object.keys(categories).length
      ? Object.keys(categories).reduce((a, b) =>
          categories[a] > categories[b] ? a : b
        )
      : "None";

    setSpentToday(todaySpent);
    setSpentThisMonth(monthSpent);
    setAvgSpending(avg.toFixed(2));
    setDominantCategory(dominant);
  };

  useEffect(() => {
    updateMetrics(expenses);
  }, [expenses]);

  // ---------------- Add Expense ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!amount || Number(amount) <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    const newExpense = {
      userId: user,
      category,
      amount: Number(amount),
      note,
      date: new Date(),
    };

    try {
      await addExpense(newExpense);
      setAmount("");
      setCategory("Food");
      setNote("");
      setShowForm(false);
    } catch (err) {
      console.error("Error submitting expense:", err);
      alert("Failed to add expense. Please try again.");
    }
  };

  return (
    <div className="home-container">
      <h2>Welcome, {user} 👋</h2>
      <p>Track your spending and stay financially aware</p>

      <div className="metrics-box">
        <div className="metric">
          <h2>Spent Today</h2>
          <p>₹{spentToday}</p>
        </div>
        <div className="metric">
          <h2>Average Spending</h2>
          <p>₹{avgSpending}</p>
        </div>
        <div className="metric">
          <h2>Spending This Month</h2>
          <p>₹{spentThisMonth}</p>
        </div>
        <div className="metric">
          <h2>Dominant Category</h2>
          <p>{dominantCategory}</p>
        </div>
      </div>

      <button className="add-btn" onClick={() => setShowForm(true)}>
        +
      </button>

      {showForm && (
        <div className="form-popup">
          <form className="expense-form" onSubmit={handleSubmit}>
            <h2>Record Expense</h2>
            <p>Date: {new Date().toLocaleDateString()}</p>
            <p>
              Time:{" "}
              {new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>

            <label>Category:</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="Food">Food</option>
              <option value="Shopping">Shopping</option>
              <option value="Travel">Travel</option>
              <option value="Bills">Bills</option>
              <option value="Others">Others</option>
            </select>

            <label>Amount:</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />

            <label>Note:</label>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} />

            <button type="submit" className="submit-btn">
              Submit
            </button>
            <button type="button" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
