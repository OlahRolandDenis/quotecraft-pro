// src/i18n/config.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import ro from './locales/ro.json';
import en from './locales/en.json';
import de from './locales/de.json';

/**
 * Language detection strategy:
 * 1. Check localStorage (user manually selected a language)
 * 2. Check browser/navigator language
 * 3. If browser lang is 'ro' → Romanian
 * 4. If browser lang is 'de' → German
 * 5. Everything else → English (default)
 */

const getDefaultLanguage = (): string => {
  // Check if user has manually saved a language
  const saved = localStorage.getItem('offercraft_lang');
  if (saved && ['ro', 'en', 'de'].includes(saved)) return saved;

  // Detect from browser
  const browserLang = navigator.language || (navigator as any).userLanguage || 'en';
  const langCode = browserLang.toLowerCase().split('-')[0];

  if (langCode === 'ro') return 'ro';
  if (langCode === 'de') return 'de';
  return 'en'; // default fallback
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      ro: { translation: ro },
      en: { translation: en },
      de: { translation: de },
    },
    lng: getDefaultLanguage(),
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: [],
    },
    // Critical: load translations synchronously so they're ready on first render
    initImmediate: false,
    react: {
      useSuspense: false,
    },
  });

/**
 * Call this when user manually changes language from Settings.
 * Saves preference to localStorage so it persists.
 */
export const changeLanguage = (lang: 'ro' | 'en' | 'de') => {
  localStorage.setItem('offercraft_lang', lang);
  i18n.changeLanguage(lang);
};

export default i18n;