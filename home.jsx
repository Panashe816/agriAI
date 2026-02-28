// =========================
// FILE: frontend/src/pages/Home.jsx
// =========================

import React, { useState } from "react";
import { predictImage } from "../api";

export default function Home({ onResult }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function onFileChange(e) {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setError(null);
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (!file) {
      alert("Please select or capture an image first");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const res = await predictImage(file);
      onResult(res); // send to Results page
    } catch (err) {
      console.error(err);
      setError("AI service failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.card}>
      <h2>📷 Upload / Capture Crop Image</h2>
      <input
        type="file"
        accept="image/*"
        capture="environment"
        onChange={onFileChange}
      />
      {preview && <img src={preview} alt="preview" style={styles.preview} />}

      <button onClick={onSubmit} disabled={loading} style={styles.button}>
        {loading ? "Analyzing..." : "Detect Pest / Disease"}
      </button>

      {error && <p style={styles.error}>{error}</p>}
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
  preview: {
    maxWidth: "100%",
    maxHeight: 300,
    marginTop: 10,
    borderRadius: 6,
    border: "1px solid #ccc",
  },
  button: {
    marginTop: 10,
    padding: "10px 16px",
    borderRadius: 6,
    border: "none",
    cursor: "pointer",
    background: "#16a34a",
    color: "white",
    fontWeight: "bold",
  },
  error: {
    color: "red",
    marginTop: 8,
  },
};