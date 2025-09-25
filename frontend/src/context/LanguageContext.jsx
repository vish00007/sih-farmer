// src/context/LanguageContext.js
import { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en"); // default English
  const [translations, setTranslations] = useState({}); // stores translated text

  const changeLanguage = async (lang) => {
    setLanguage(lang);
    // Here we can fetch translations from backend (Google Translate API)
    const translatedTexts = await fetchTranslations(lang);
    setTranslations(translatedTexts);
  };

  return (
    <LanguageContext.Provider value={{ language, translations, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

// Dummy function to call backend, implement your /translate API call here
const fetchTranslations = async (lang) => {
  // You can send all static texts to backend and get translations
  const textsToTranslate = {
    landingTitle: "KRISHMITRA",
    landingSubtitle: "Empowering Farmers with AI for a Future Harvest",
    signupTitle: "Join KrishMitra",
    signupSubtitle: "Empowering Farmers with AI-driven insights",
    loginTitle: "Login to KrishMitra",
    loginSubtitle: "Access AI-driven insights to farmers",
    otpTitle: "Verify OTP",
    otpSubtitle: "Enter the 6-digit code sent to your mobile number 📲",
    // add more keys for other texts
  };

  const res = await fetch("http://localhost:5000/translate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ texts: textsToTranslate, target: lang }),
  });

  const data = await res.json();
  return data.translations; // expected { landingTitle: "...", signupTitle: "...", ... }
};
