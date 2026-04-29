import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useExpenses } from "../context/ExpensesContext";

import "./History.css";

export default function History() {
  const { user, loading } = useAuth();
  const { expenses, fetchExpenses } = useExpenses();
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    if (!loading && user) fetchExpenses(); // fetch only when user is ready
  }, [user, loading, fetchExpenses]);

  const filteredExpenses = expenses.filter((e) => {
    const today = new Date();
    const expenseDate = new Date(e.date);

    if (filter === "Daily")
      return expenseDate.toDateString() === today.toDateString();

    if (filter === "Weekly") {
      const weekAgo = new Date();
      weekAgo.setDate(today.getDate() - 7);
      return expenseDate >= weekAgo;
    }

    if (filter === "Monthly")
      return (
        expenseDate.getMonth() === today.getMonth() &&
        expenseDate.getFullYear() === today.getFullYear()
      );

    return true;
  });

  return (
    <div className="history-container">
      <h2>Spending History</h2>

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="filter-dropdown"
      >
        <option value="All">All</option>
        <option value="Daily">Daily</option>
        <option value="Weekly">Weekly</option>
        <option value="Monthly">Monthly</option>
      </select>

      <table className="history-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          {filteredExpenses.length > 0 ? (
            filteredExpenses.map((e, idx) => (
              <tr key={idx}>
                <td>{new Date(e.date).toLocaleDateString()}</td>
                <td>{e.category}</td>
                <td>₹{e.amount}</td>
                <td>{e.note || "-"}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="no-data">
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

//new
