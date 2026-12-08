import React from "react";
import ReactDOM from "react-dom/client";
import "@/index.css";
import App from "@/App";
import { SUPPORTED_LANGUAGES } from "@/i18n/LanguageContext";

// /es/… fixes the language; the pre-rendered page is replaced by the live app.
const first = window.location.pathname.split("/")[1];
const language = SUPPORTED_LANGUAGES.includes(first) ? first : undefined;

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App language={language} />
  </React.StrictMode>,
);
