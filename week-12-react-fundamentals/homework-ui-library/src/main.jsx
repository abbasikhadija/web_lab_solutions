// main.jsx — puts the React app into <div id="root"> in index.html
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Bootstrap's CSS must be imported once, before our own CSS
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
