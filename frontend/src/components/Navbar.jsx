import React from "react";
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext"; // ✅ correct

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg bg-light px-4">
      <span className="navbar-brand fw-bold">Expense Tracker</span>

      <div className="collapse navbar-collapse justify-content-end">
        <ul className="navbar-nav">
          {isAuthenticated ? (
            <>
              <li className="nav-item">
                <Link to="/home" className="nav-link">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/dashboard" className="nav-link">
                  Dashboard
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/history" className="nav-link">
                  History
                </Link>
              </li>
              <li className="nav-item">
                <button
                  onClick={logout}
                  className="nav-link btn btn-link text-danger"
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <li className="nav-item">
              <Link to="/login" className="nav-link">
                Login
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}
