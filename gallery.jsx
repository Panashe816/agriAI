// =========================
// FILE: frontend/src/components/Gallery.jsx
// =========================

import React from "react";

export default function Gallery({ items }) {
  if (!items || items.length === 0) {
    return <p>No images available.</p>;
  }

  return (
    <div className="gallery">
      {items.map((g) => (
        <div key={g.id} className="gallery-item">
          <img src={g.image_url} alt={g.disease_name} />
          <div className="gallery-caption">
            <strong>{g.crop_name}</strong>
            <span>{g.disease_name}</span>
          </div>
        </div>
      ))}
    </div>
  );
}