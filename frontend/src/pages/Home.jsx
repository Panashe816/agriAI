// =========================
// FILE: frontend/src/pages/Home.jsx
// =========================

import React, { useState, useRef } from "react";
import { predictImage } from "../api.js";

export default function Home() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const galleryInput = useRef(null);
  const cameraInput = useRef(null);

  function onFileChange(e) {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResult(null);
    setError(null);
  }

  function openGallery() {
    galleryInput.current.click();
  }

  function openCamera() {
    cameraInput.current.click();
  }

  function connectDrone() {
    alert("Option to connect to drone is not yet available.");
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
      setResult(res);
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

      {/* Hidden Inputs */}
      <input
        type="file"
        accept="image/*"
        ref={galleryInput}
        style={{ display: "none" }}
        onChange={onFileChange}
      />

      <input
        type="file"
        accept="image/*"
        capture="environment"
        ref={cameraInput}
        style={{ display: "none" }}
        onChange={onFileChange}
      />

      {/* BUTTONS */}
      <div style={styles.buttonRow}>
        <button style={styles.secondaryButton} onClick={openGallery}>
          Choose From Gallery
        </button>

        <button style={styles.secondaryButton} onClick={openCamera}>
          Take Photo Using Camera
        </button>

        <button style={styles.droneButton} onClick={connectDrone}>
          Connect to Drone
        </button>
      </div>

      {preview && (
        <img src={preview} alt="preview" style={styles.preview} />
      )}

      <button onClick={onSubmit} disabled={loading} style={styles.button}>
        {loading ? "Analyzing..." : "Detect Pest / Disease"}
      </button>

      {error && <p style={styles.error}>{error}</p>}

      {/* ========================= */}
      {/* RESULT SECTION */}
      {/* ========================= */}

      {result && (
        <div style={styles.resultBox}>
          <h3>🧠 Detection Result</h3>

          <p><strong>Crop:</strong> {result.crop_name}</p>
          <p><strong>Disease:</strong> {result.disease_name}</p>
          <p><strong>Description:</strong> {result.description}</p>

          {/* SOIL ADVICE */}
          {result.soil_based_suggestions && (
            <>
              <h4>🌱 Soil Advice</h4>
              <ul>
                {Object.entries(result.soil_based_suggestions).map(
                  ([key, value]) => (
                    <li key={key}>
                      <strong>{key.replace(/_/g, " ")}:</strong> {value}
                    </li>
                  )
                )}
              </ul>
            </>
          )}

          {/* SPRAYING STRATEGY */}
          {result.spraying_strategy && (
            <>
              <h4>🚿 Spraying Strategy</h4>
              <ul>
                {Object.entries(result.spraying_strategy).map(
                  ([key, value]) => (
                    <li key={key}>
                      <strong>{key.replace(/_/g, " ")}:</strong> {value}
                    </li>
                  )
                )}
              </ul>
            </>
          )}

          {/* CHEMICALS */}
          {result.recommended_chemicals && (
            <>
              <h4>🧪 Recommended Chemicals</h4>
              <ul>
                {result.recommended_chemicals.map((chem, index) => (
                  <li key={index} style={{ marginBottom: 8 }}>
                    <strong>{chem.active_ingredient}</strong>{" "}
                    ({chem.chemical_type}) <br />
                    Product: {chem.example_product_commonly_available_in_zimbabwe} <br />
                    Dosage: {chem.basic_dosage_per_litre_of_water}
                  </li>
                ))}
              </ul>
            </>
          )}

          <p>
            <strong>Confidence:</strong> {result.confidence}%
          </p>
        </div>
      )}
    </div>
  );
}

// =========================
// STYLES
// =========================

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: 8,
    padding: 20,
    background: "#fff",
    maxWidth: 700,
    margin: "auto",
  },

  buttonRow: {
    display: "flex",
    gap: 10,
    flexWrap: "wrap",
    marginTop: 10,
    marginBottom: 10,
  },

  secondaryButton: {
    padding: "8px 14px",
    borderRadius: 6,
    border: "1px solid #ccc",
    cursor: "pointer",
    background: "#f1f5f9",
    fontWeight: "600",
  },

  droneButton: {
    padding: "8px 14px",
    borderRadius: 6,
    border: "none",
    cursor: "pointer",
    background: "#64748b",
    color: "white",
    fontWeight: "600",
  },

  preview: {
    maxWidth: "100%",
    maxHeight: 300,
    marginTop: 15,
    borderRadius: 6,
    border: "1px solid #ccc",
  },

  button: {
    marginTop: 15,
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
    marginTop: 10,
  },

  resultBox: {
    marginTop: 25,
    padding: 15,
    borderRadius: 8,
    background: "#f9fafb",
    border: "1px solid #e5e7eb",
  },
};
