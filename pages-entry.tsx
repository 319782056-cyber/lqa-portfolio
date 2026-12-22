import React from "react";
import { createRoot } from "react-dom/client";
import DashboardClient from "./app/dashboard-client";
import "./app/globals.css";
import "./app/dashboard.css";

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root mount element");

createRoot(root).render(
  <React.StrictMode>
    <DashboardClient />
  </React.StrictMode>,
);
