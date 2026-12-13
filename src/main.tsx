import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../assets/css/portfolio.css";
import App from "./App";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("The portfolio root element is missing.");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
