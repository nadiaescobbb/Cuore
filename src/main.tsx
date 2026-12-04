
import React from "react";
import ReactDOM from "react-dom/client";

import App from "./app/App";

import "@fontsource/crimson-pro";
import "@fontsource/inter";

import "./styles/globals.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);