import { StrictMode } from "react";
import { createRoot } from "react";
import App from "./App.jsx";

console.log("Loading the app...");

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
