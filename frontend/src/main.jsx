// =========================
// FILE: frontend/src/main.jsx
// =========================

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./app.jsx";   // <-- Capital A variable name
import "./style.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
