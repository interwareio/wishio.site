import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./i18n/LanguageContext";
import Landing from "./components/wishio/Landing";
import PrivacyPolicy from "./components/wishio/PrivacyPolicy";
import TermsAndConditions from "./components/wishio/TermsAndConditions";

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/privacy" element={<PrivacyPolicy />} />
    <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
  </Routes>
);

// `language`: set by an address such as /es/…, which also becomes the router's base.
function App({ language, router = <BrowserRouter basename={language ? `/${language}` : undefined} /> }) {
  return (
    <LanguageProvider initialLanguage={language}>
      <div className="App font-sans antialiased">
        {React.cloneElement(router, {}, <AppRoutes />)}
      </div>
    </LanguageProvider>
  );
}

export default App;
