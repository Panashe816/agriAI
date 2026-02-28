// =========================
// FILE: frontend/src/pages/History.jsx
// =========================

import React, { useEffect, useState } from "react";
import { fetchHistory } from "../api.js";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const data = await fetchHistory();
      setHistory(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.card}>
      <h2>📜 Scan History</h2>
      {loading && <p>Loading...</p>}
      {!loading && history.length === 0 && <p>No scans yet.</p>}

      <ul>
        {history.map((h) => (
          <li key={h.id}>
            {new Date(h.created_at).toLocaleString()} —{" "}
            <b>{h.disease_name || "Unknown"}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: 8,
    padding: 16,
    background: "#fff",
  },
};