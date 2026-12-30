import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import pt from "./locales/pt.json";

i18n.use(initReactI18next).init({
    lng: "pt",
    fallbackLng: "pt",
    resources: {
        en: { translation: en },
        pt: { translation: pt },
    },
    interpolation: {
        escapeValue: false,
    },
});

i18n.on("languageChanged", language => { document.documentElement.lang = language });
export default i18n;
