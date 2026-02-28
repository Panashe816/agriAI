// =========================
// FILE: frontend/src/pages/Results.jsx
// =========================

import React from "react";

export default function Results({ result }) {
  if (!result) {
    return (
      <div style={styles.card}>
        <p>No result yet. Upload an image first.</p>
      </div>
    );
  }

  return (
    <div style={styles.card}>
      <h2>🧠 Detection Result</h2>
      <p><b>Crop:</b> {result.crop_name || "Unknown"}</p>
      <p><b>Disease:</b> {result.disease_name || "Unknown"}</p>
      <p><b>Description:</b> {result.description || "-"}</p>
      <p><b>Suggested Action:</b> {result.suggested_action || "-"}</p>
      <p>
        <b>Confidence:</b>{" "}
        {result.confidence !== null && result.confidence !== undefined
          ? `${Math.round(result.confidence * 100)}%`
          : "N/A"}
      </p>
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