import React, { useState } from "react";
import { useExpenses } from "../context/ExpensesContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import "./Dashboard.css";

export default function Dashboard() {
  const { expenses } = useExpenses();
  const [selectedView, setSelectedView] = useState("Monthly");

  const today = new Date();

  // Filter expenses based on tab
  const filteredExpenses = expenses.filter((e) => {
    const date = new Date(e.date);
    if (selectedView === "Daily") return date.toDateString() === today.toDateString();
    if (selectedView === "Weekly") {
      const weekAgo = new Date();
      weekAgo.setDate(today.getDate() - 7);
      return date >= weekAgo;
    }
    if (selectedView === "Monthly")
      return date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear();
    return true;
  });

  // Prepare chart data
  const chartData = filteredExpenses.reduce((acc, e) => {
    const dateStr = new Date(e.date).toLocaleDateString();
    const item = acc.find((i) => i.date === dateStr);
    if (item) item.amount += e.amount;
    else acc.push({ date: dateStr, amount: e.amount });
    return acc;
  }, []);

  if (chartData.length === 0) {
    chartData.push({ date: today.toLocaleDateString(), amount: 0 });
  }

  return (
    <div className="dashboard-container">
      <h2>Expense Overview 📊</h2>

      <div className="tabs">
        {["Daily", "Weekly", "Monthly"].map((tab) => (
          <button
            key={tab}
            className={selectedView === tab ? "active" : ""}
            onClick={() => setSelectedView(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mountain-chart">
        <ResponsiveContainer width="100%" height={400}>
          <BarChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
            barCategoryGap="20%"
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#dfe6e9" />
            <XAxis dataKey="date" tick={{ fill: "#2d3436" }} />
            <YAxis tick={{ fill: "#2d3436" }} />
            <Tooltip />
            <Bar
              dataKey="amount"
              fill="#0984e3"
              radius={[8, 8, 0, 0]} // rounded top corners
              barSize={40}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
