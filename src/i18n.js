// import i18n from "i18next";
// import { initReactI18next } from "react-i18next";

// import en from "./locales/en/translation.json";
// import np from "./locales/np/translation.json";

// i18n
//   .use(initReactI18next)
//   .init({
//     resources: {
//       en: { translation: en },
//       np: { translation: np }
//     },
//     lng: localStorage.getItem("lang") || "en",
//     fallbackLng: "en",
//     interpolation: {
//       escapeValue: false
//     }
//   });

// export default i18n;


import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";


import en from './locales/en/translation.json';
import ne from './locales/np/translation.json'

i18n
  .use(LanguageDetector) // detect browser language
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: en,
      },
      ne: {
        translation: ne,
      },
    },

    // default language
    lng: localStorage.getItem("lang") || "en",

    fallbackLng: "en",

    supportedLngs: ["en", "ne"],

    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },

    interpolation: {
      escapeValue: false,
    },
  });

// Save selected language
i18n.on("languageChanged", (lng) => {
  localStorage.setItem("lang", lng);
});

export default i18n;