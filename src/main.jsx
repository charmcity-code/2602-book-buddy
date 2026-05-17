import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AuthProvider } from "./auth/AuthContext";
import { LincolnProvider } from "./auth/LincolnContext";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";

createRoot(document.getElementById("root")).render(
  <StrictMode>
  <AuthProvider>
  <LincolnProvider>
  <BrowserRouter>
    <App />
  </BrowserRouter>
  </LincolnProvider>
  </AuthProvider>
  </StrictMode>
);
