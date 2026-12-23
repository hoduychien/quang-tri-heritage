import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "@fontsource/be-vietnam-pro/400.css";
import "lenis/dist/lenis.css";
import "./styles.css";
import App from "./App";

document.addEventListener("pointerdown", () => {
  document.documentElement.dataset.pointer = "";
}, true);
document.addEventListener("keydown", () => {
  delete document.documentElement.dataset.pointer;
}, true);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
