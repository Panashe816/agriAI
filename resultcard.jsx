// =========================
// FILE: frontend/src/components/ResultCard.jsx
// =========================

import React from "react";

export default function ResultCard({ result }) {
  if (!result) return null;

  const confidence =
    result.confidence !== null && result.confidence !== undefined
      ? Math.round(result.confidence * 100)
      : null;

  return (
    <div className="card">
      <h3>🧠 AI Result</h3>
      <div className="result-grid">
        <div>
          <span className="label">Crop</span>
          <p>{result.crop_name || "Unknown"}</p>
        </div>
        <div>
          <span className="label">Disease</span>
          <p>{result.disease_name || "Unknown"}</p>
        </div>
        <div className="full">
          <span className="label">Description</span>
          <p>{result.description || "-"}</p>
        </div>
        <div className="full">
          <span className="label">Suggested Action</span>
          <p>{result.suggested_action || "-"}</p>
        </div>
        <div>
          <span className="label">Confidence</span>
          <p>{confidence !== null ? `${confidence}%` : "N/A"}</p>
          {confidence !== null && (
            <div className="bar">
              <div className="bar-fill" style={{ width: `${confidence}%` }} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}