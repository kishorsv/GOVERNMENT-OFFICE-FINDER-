"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { Locale } from "@/data/types";

export const LOCALES: { code: Locale; label: string; native: string }[] = [
  { code: "en", label: "English", native: "English" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "kn", label: "Kannada", native: "ಕನ್ನಡ" }
];

/**
 * UI string dictionaries. Translations are provided for guidance; official and
 * legal information is always shown with its authoritative source rather than
 * relying on machine translation.
 */
const DICT: Record<Locale, Record<string, string>> = {
  en: {
    "tagline": "Find the Right Government Service. Find the Right Office.",
    "nav.home": "Home",
    "nav.offices": "Find Offices",
    "nav.services": "Services",
    "nav.departments": "Departments",
    "nav.map": "Map",
    "nav.updates": "Updates",
    "nav.emergency": "Emergency",
    "nav.assistant": "AI Assistant",
    "nav.dashboard": "My CivicFind",
    "hero.headline": "Find the Right Government Service.",
    "hero.headline2": "Find the Right Office.",
    "hero.sub": "Discover government offices, services, departments and public facilities near you — with clear information, intelligent search and trusted official sources.",
    "hero.cta.offices": "Find Offices Near Me",
    "hero.cta.services": "Explore Government Services",
    "hero.search.placeholder": "What government service or office are you looking for?",
    "hero.search.hint": "Try: Income Certificate, RTO, Government Hospital…",
    "nearby.heading": "Government Services Near You",
    "nearby.sub": "Use your location or search by city, district or PIN code.",
    "nearby.useLocation": "Use My Location",
    "nearby.enterLocation": "Enter City / District / PIN Code",
    "common.verified": "Verified",
    "common.needsReview": "Needs Review",
    "common.unverified": "Unverified",
    "common.source": "Official Source",
    "common.lastVerified": "Last Verified",
    "common.getDirections": "Get Directions",
    "common.viewOffice": "View Office",
    "common.kmAway": "away",
    "common.loading": "Loading",
    "common.retry": "Retry",
    "common.backToHome": "Back to Home",
    "common.language": "Language",
    "access.title": "Accessibility",
    "access.reducedMotion": "Reduced motion",
    "access.highContrast": "High contrast",
    "access.largeText": "Large text",
    "access.simpleLanguage": "Simple language",
    "civicpulse.name": "CivicPulse AI",
    "civicpulse.digitalTwin": "Office Digital Twin",
    "civicpulse.verifyOffice": "Verify this office",
    "civicpulse.routeIntel": "Route Intelligence",
    "civicpulse.statusOpen": "Open Now",
    "civicpulse.incidents": "Civic Incidents",
    "civicpulse.satellite": "Satellite View",
    "disclaimer": "CivicFind / CivicPulse is an independent civic-information platform. Government information may change. Always verify important details through the relevant official government source before visiting or submitting an application."
  },
  hi: {
    "tagline": "सही सरकारी सेवा खोजें। सही कार्यालय खोजें।",
    "nav.home": "होम",
    "nav.offices": "कार्यालय खोजें",
    "nav.services": "सेवाएँ",
    "nav.departments": "विभाग",
    "nav.map": "मानचित्र",
    "nav.updates": "अपडेट",
    "nav.emergency": "आपातकाल",
    "nav.assistant": "AI सहायक",
    "nav.dashboard": "मेरा CivicFind",
    "hero.headline": "सही सरकारी सेवा खोजें।",
    "hero.headline2": "सही कार्यालय खोजें।",
    "hero.sub": "अपने आस-पास के सरकारी कार्यालयों, सेवाओं, विभागों और सार्वजनिक सुविधाओं को खोजें — स्पष्ट जानकारी, बुद्धिमान खोज और विश्वसनीय आधिकारिक स्रोतों के साथ।",
    "hero.cta.offices": "मेरे पास के कार्यालय खोजें",
    "hero.cta.services": "सरकारी सेवाएँ देखें",
    "hero.search.placeholder": "आप कौन सी सरकारी सेवा या कार्यालय खोज रहे हैं?",
    "hero.search.hint": "उदाहरण: आय प्रमाण पत्र, RTO, सरकारी अस्पताल…",
    "nearby.heading": "आपके पास सरकारी सेवाएँ",
    "nearby.sub": "अपना स्थान उपयोग करें या शहर, ज़िला या पिन कोड से खोजें।",
    "nearby.useLocation": "मेरा स्थान उपयोग करें",
    "nearby.enterLocation": "शहर / ज़िला / पिन कोड दर्ज करें",
    "common.verified": "सत्यापित",
    "common.needsReview": "समीक्षा आवश्यक",
    "common.unverified": "असत्यापित",
    "common.source": "आधिकारिक स्रोत",
    "common.lastVerified": "अंतिम सत्यापन",
    "common.getDirections": "दिशा-निर्देश प्राप्त करें",
    "common.viewOffice": "कार्यालय देखें",
    "common.kmAway": "दूर",
    "common.loading": "लोड हो रहा है",
    "common.retry": "पुनः प्रयास",
    "common.backToHome": "होम पर वापस",
    "common.language": "भाषा",
    "access.title": "सुगमता",
    "access.reducedMotion": "कम गति",
    "access.highContrast": "उच्च कंट्रास्ट",
    "access.largeText": "बड़ा टेक्स्ट",
    "access.simpleLanguage": "सरल भाषा",
    "civicpulse.name": "CivicPulse AI",
    "civicpulse.digitalTwin": "कार्यालय डिजिटल ट्विन",
    "civicpulse.verifyOffice": "इस कार्यालय को सत्यापित करें",
    "civicpulse.routeIntel": "मार्ग बुद्धिमत्ता",
    "civicpulse.statusOpen": "अभी खुला है",
    "civicpulse.incidents": "नागरिक घटनाएं",
    "civicpulse.satellite": "उपग्रह दृश्य",
    "disclaimer": "CivicFind / CivicPulse एक स्वतंत्र नागरिक-सूचना मंच है। सरकारी जानकारी बदल सकती है। जाने या आवेदन करने से पहले प्रासंगिक आधिकारिक सरकारी स्रोत से महत्वपूर्ण विवरण सत्यापित करें।"
  },
  kn: {
    "tagline": "ಸರಿಯಾದ ಸರ್ಕಾರಿ ಸೇವೆಯನ್ನು ಹುಡುಕಿ. ಸರಿಯಾದ ಕಚೇರಿಯನ್ನು ಹುಡುಕಿ.",
    "nav.home": "ಮುಖಪುಟ",
    "nav.offices": "ಕಚೇರಿಗಳನ್ನು ಹುಡುಕಿ",
    "nav.services": "ಸೇವೆಗಳು",
    "nav.departments": "ಇಲಾಖೆಗಳು",
    "nav.map": "ನಕ್ಷೆ",
    "nav.updates": "ನವೀಕರಣಗಳು",
    "nav.emergency": "ತುರ್ತು",
    "nav.assistant": "AI ಸಹಾಯಕ",
    "nav.dashboard": "ನನ್ನ CivicFind",
    "hero.headline": "ಸರಿಯಾದ ಸರ್ಕಾರಿ ಸೇವೆಯನ್ನು ಹುಡುಕಿ.",
    "hero.headline2": "ಸರಿಯಾದ ಕಚೇರಿಯನ್ನು ಹುಡುಕಿ.",
    "hero.sub": "ಸ್ಪಷ್ಟ ಮಾಹಿತಿ, ಬುದ್ಧಿವಂತ ಹುಡುಕಾಟ ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹ ಅಧಿಕೃತ ಮೂಲಗಳೊಂದಿಗೆ — ನಿಮ್ಮ ಸಮೀಪದ ಸರ್ಕಾರಿ ಕಚೇರಿಗಳು, ಸೇವೆಗಳು, ಇಲಾಖೆಗಳು ಮತ್ತು ಸಾರ್ವಜನಿಕ ಸೌಲಭ್ಯಗಳನ್ನು ಕಂಡುಕೊಳ್ಳಿ.",
    "hero.cta.offices": "ಹತ್ತಿರದ ಕಚೇರಿಗಳನ್ನು ಹುಡುಕಿ",
    "hero.cta.services": "ಸರ್ಕಾರಿ ಸೇವೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
    "hero.search.placeholder": "ನೀವು ಯಾವ ಸರ್ಕಾರಿ ಸೇವೆ ಅಥವಾ ಕಚೇರಿಯನ್ನು ಹುಡುಕುತ್ತಿದ್ದೀರಿ?",
    "hero.search.hint": "ಉದಾಹರಣೆ: ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ, RTO, ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆ…",
    "nearby.heading": "ನಿಮ್ಮ ಸಮೀಪದ ಸರ್ಕಾರಿ ಸೇವೆಗಳು",
    "nearby.sub": "ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಬಳಸಿ ಅಥವಾ ನಗರ, ಜಿಲ್ಲೆ ಅಥವಾ PIN ಕೋಡ್ ಮೂಲಕ ಹುಡುಕಿ.",
    "nearby.useLocation": "ನನ್ನ ಸ್ಥಳ ಬಳಸಿ",
    "nearby.enterLocation": "ನಗರ / ಜಿಲ್ಲೆ / ಪಿನ್ ಕೋಡ್ ನಮೂದಿಸಿ",
    "common.verified": "ಪರಿಶೀಲಿಸಲಾಗಿದೆ",
    "common.needsReview": "ಪರಿಶೀಲನೆ ಅಗತ್ಯ",
    "common.unverified": "ಪರಿಶೀಲಿಸಿಲ್ಲ",
    "common.source": "ಅಧಿಕೃತ ಮೂಲ",
    "common.lastVerified": "ಕೊನೆಯ ಪರಿಶೀಲನೆ",
    "common.getDirections": "ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ",
    "common.viewOffice": "ಕಚೇರಿ ನೋಡಿ",
    "common.kmAway": "ದೂರ",
    "common.loading": "ಲೋಡ್ ಆಗುತ್ತಿದೆ",
    "common.retry": "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
    "common.backToHome": "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
    "common.language": "ಭಾಷೆ",
    "access.title": "ಪ್ರವೇಶಿಸುವಿಕೆ",
    "access.reducedMotion": "ಕಡಿಮೆ ಚಲನೆ",
    "access.highContrast": "ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್",
    "access.largeText": "ದೊಡ್ಡ ಪಠ್ಯ",
    "access.simpleLanguage": "ಸರಳ ಭಾಷೆ",
    "civicpulse.name": "CivicPulse AI",
    "civicpulse.digitalTwin": "ಕಚೇರಿ ಡಿಜಿಟಲ್ ಅವಳಿ",
    "civicpulse.verifyOffice": "ಈ ಕಚೇರಿಯನ್ನು ಪರಿಶೀಲಿಸಿ",
    "civicpulse.routeIntel": "ಮಾರ್ಗ ಬುದ್ಧಿಮತ್ತೆ",
    "civicpulse.statusOpen": "ಈಗ ತೆರೆದಿದೆ",
    "civicpulse.incidents": "ನಾಗರಿಕ ಅಡಚಣೆಗಳು",
    "civicpulse.satellite": "ಉಪಗ್ರಹ ನೋಟ",
    "disclaimer": "CivicFind / CivicPulse ಒಂದು ಸ್ವತಂತ್ರ ನಾಗರಿಕ-ಮಾಹಿತಿ ವೇದಿಕೆ. ಸರ್ಕಾರಿ ಮಾಹಿತಿ ಬದಲಾಗಬಹುದು. ಭೇಟಿ ನೀಡುವ ಅಥವಾ ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಸಂಬಂಧಿತ ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಮೂಲದ ಮೂಲಕ ಪ್ರಮುಖ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ."
  }
};

interface I18nCtx {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string) => string;
}

const Ctx = createContext<I18nCtx>({ locale: "en", setLocale: () => {}, t: (k) => k });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");
  const t = useCallback((key: string) => DICT[locale][key] ?? DICT.en[key] ?? key, [locale]);
  const value = useMemo(() => ({ locale, setLocale, t }), [locale, t]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n() {
  return useContext(Ctx);
}
