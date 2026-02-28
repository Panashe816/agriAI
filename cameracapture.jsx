// =========================
// FILE: frontend/src/components/CameraCapture.jsx
// =========================

import React, { useEffect, useRef, useState } from "react";

export default function CameraCapture({ onCapture }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!active) return;

    async function startCamera() {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    }

    startCamera();

    return () => {
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach((t) => t.stop());
      }
    };
  }, [active]);

  function capture() {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    canvas.toBlob((blob) => {
      onCapture(blob);
      setActive(false);
    }, "image/jpeg", 0.9);
  }

  return (
    <div className="card">
      <h3>📷 Camera Capture</h3>

      {!active && (
        <button className="btn" onClick={() => setActive(true)}>
          Open Camera
        </button>
      )}

      {active && (
        <div className="camera-wrap">
          <video ref={videoRef} autoPlay playsInline className="camera-video" />
          <canvas ref={canvasRef} style={{ display: "none" }} />
          <div className="camera-actions">
            <button className="btn primary" onClick={capture}>
              Capture Photo
            </button>
            <button className="btn ghost" onClick={() => setActive(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}