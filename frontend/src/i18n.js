import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// Import JSON translations directly
import enTranslation from "../src/locales/en/translation.json";
import esTranslation from "../src/locales/es/translation.json";
import knTranslation from "../src/locales/kn/translation.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: false,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: {
        translation: enTranslation,
      },
      es: {
        translation: esTranslation,
      },
      kn: { translation: knTranslation }
    },
  });

export default i18n;
