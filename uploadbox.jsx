// =========================
// FILE: frontend/src/components/UploadBox.jsx
// =========================

import React from "react";

export default function UploadBox({ onFileSelect }) {
  return (
    <div className="card">
      <h3>📤 Upload Crop Image</h3>
      <input
        type="file"
        accept="image/*"
        className="file-input"
        onChange={(e) => onFileSelect(e.target.files[0])}
      />
      <p className="hint">Tip: Use clear photos of leaves for best results.</p>
    </div>
  );
}