import React, { useEffect, useState } from "react";
import { fetchGallery } from "../api.js";

export default function Database() {
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const data = await fetchGallery();
      setGallery(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h2>📚 Dataset Gallery (Presentation)</h2>
      {loading && <p>Loading...</p>}
      <div className="gallery">
        {gallery.map((g) => (
          <div key={g.id} className="gallery-item">
            <img src={g.image_url} alt={g.disease_name} />
            <div className="gallery-caption">
              <strong>{g.crop_name}</strong>
              <span>{g.disease_name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}