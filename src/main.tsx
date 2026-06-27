import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./LeaveManagement";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
