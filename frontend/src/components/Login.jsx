import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

export default function AuthForm() {
  const { login } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    const url = isRegister
      ? "http://localhost:5000/auth/register"
      : "http://localhost:5000/auth/login";

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json().catch(() => null);

      if (res.ok) {
        if (isRegister) {
          setSuccess("✅ Registered successfully! You can now login.");
          setIsRegister(false);
        } else {
          login(data.user);
        }
      } else {
        setError((data && data.message) || "❌ Something went wrong");
      }
    } catch (err) {
      console.error("Login/Register error:", err);
      setError("⚠️ Server error, try again later");
    }

    setLoading(false);
  };

  return (
    <div className="login-container">
      <h1 className="login-title">
        💰 {isRegister ? "Join SmartSpend Today" : "Welcome Back to SmartSpend"}
      </h1>
      <p className="login-subtitle">
        {isRegister
          ? "Create your free account and start tracking your expenses smartly."
          : "Login to manage your finances and take control of your spending."}
      </p>

      {error && <p className="error-msg">{error}</p>}
      {success && <p className="success-msg">{success}</p>}
      {loading && <p>Loading...</p>}

      <form onSubmit={handleSubmit} className="login-form">
        <input
          type="text"
          name="username"
          placeholder="Enter username"
          value={formData.username}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <button type="submit" disabled={loading}>
          {isRegister ? "Create Account" : "Login"}
        </button>
      </form>

      <p className="switch-text">
        {isRegister ? "Already have an account?" : "New to SmartSpend?"}{" "}
        <button
          onClick={() => {
            setIsRegister(!isRegister);
            setError("");
            setSuccess("");
          }}
          className="switch-btn"
        >
          {isRegister ? "Login" : "Register"}
        </button>
      </p>
    </div>
  );
}
