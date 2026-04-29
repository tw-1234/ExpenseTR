import React, { createContext, useState, useEffect, useContext } from "react";
import { useAuth } from "./AuthContext";

const ExpensesContext = createContext();

export function ExpensesProvider({ children }) {
  const { user } = useAuth();
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    if (!user) return;
    try {
      const res = await fetch(`http://localhost:5000/expenses/${user}`);
      if (!res.ok) throw new Error("Failed to fetch expenses");
      const data = await res.json();
      setExpenses(data);
    } catch (err) {
      console.error("Error fetching expenses:", err);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, [user]);

  const addExpense = async (newExpense) => {
    try {
      const res = await fetch("http://localhost:5000/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newExpense),
      });
      if (!res.ok) throw new Error("Failed to add expense");
      const savedExpense = await res.json();
      setExpenses((prev) => [savedExpense, ...prev]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <ExpensesContext.Provider value={{ expenses, addExpense, fetchExpenses }}>
      {children}
    </ExpensesContext.Provider>
  );
}

export const useExpenses = () => useContext(ExpensesContext);
