// =========================
// FILE: frontend/src/App.jsx
// =========================

import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Results from "./pages/Results.jsx";
import History from "./pages/History.jsx";
import Database from "./pages/Database.jsx";

export default function App() {
  const [result, setResult] = useState(null);

  return (
    <BrowserRouter>
      <div style={styles.app}>
        {/* Top Navigation */}
        <header style={styles.header}>
          <h1 style={styles.title}>🌱 Agri AI</h1>
          <nav style={styles.nav}>
            <NavLink to="/" style={navLinkStyle}>
              Home
            </NavLink>
            <NavLink to="/results" style={navLinkStyle}>
              Results
            </NavLink>
            <NavLink to="/history" style={navLinkStyle}>
              History
            </NavLink>
            <NavLink to="/database" style={navLinkStyle}>
              Database
            </NavLink>
          </nav>
        </header>

        {/* Pages */}
        <main style={styles.container}>
          <Routes>
            <Route path="/" element={<Home onResult={setResult} />} />
            <Route path="/results" element={<Results result={result} />} />
            <Route path="/history" element={<History />} />
            <Route path="/database" element={<Database />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer style={styles.footer}>
          <p>© {new Date().getFullYear()} Agri AI – Pest & Disease Detection</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

function navLinkStyle({ isActive }) {
  return {
    color: isActive ? "#22c55e" : "#e5e7eb",
    textDecoration: "none",
    fontWeight: "bold",
    padding: "6px 10px",
    borderRadius: 6,
    background: isActive ? "rgba(34,197,94,0.15)" : "transparent",
  };
}

const styles = {
  app: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "#f1f5f9",
  },
  header: {
    background: "#0f172a",
    color: "white",
    padding: "12px 16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 12,
  },
  title: {
    margin: 0,
    fontSize: 22,
  },
  nav: {
    display: "flex",
    gap: 8,
  },
  container: {
    flex: 1,
    maxWidth: 900,
    width: "100%",
    margin: "0 auto",
    padding: 16,
  },
  footer: {
    textAlign: "center",
    padding: 12,
    fontSize: 12,
    color: "#64748b",
    background: "#e2e8f0",
  },
};