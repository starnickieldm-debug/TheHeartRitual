import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from './translations';

const LanguageContext = createContext({
  language: 'en',
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: (key, fallback = '') => fallback || key || '',
});

export function LanguageProvider({ children }) {
  // Check local storage or browser language
  const [language, setLanguageState] = useState(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const savedLang = localStorage.getItem('heart_ritual_language');
        if (savedLang === 'es' || savedLang === 'en') return savedLang;
      }
      return 'en';
    } catch {
      return 'en';
    }
  });

  const setLanguage = (lang) => {
    if (lang === 'es' || lang === 'en') {
      setLanguageState(lang);
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          localStorage.setItem('heart_ritual_language', lang);
        }
      } catch (e) {
        console.error('Failed to save language to localStorage:', e);
      }
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'es' : 'en');
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  /**
   * Safe translation helper: ALWAYS returns a string (never an object or undefined)
   * to avoid React "Objects are not valid as a React child" errors.
   */
  const t = (key, fallback = '') => {
    if (!key || typeof key !== 'string') return '';
    const keys = key.split('.');
    
    // 1. Try current language
    const currentDict = (translations && translations[language]) || (translations && translations['en']) || {};
    let val = currentDict;
    for (const k of keys) {
      if (val && typeof val === 'object' && k in val) {
        val = val[k];
      } else {
        val = undefined;
        break;
      }
    }

    if (typeof val === 'string') {
      return val;
    }

    // 2. Fallback to English dictionary
    const fallbackDict = (translations && translations['en']) || {};
    let fbVal = fallbackDict;
    for (const fk of keys) {
      if (fbVal && typeof fbVal === 'object' && fk in fbVal) {
        fbVal = fbVal[fk];
      } else {
        fbVal = undefined;
        break;
      }
    }

    if (typeof fbVal === 'string') {
      return fbVal;
    }

    // 3. Fallback string or key
    return key;
  };

  /**
   * Helper to retrieve raw objects/arrays from translations (e.g. FAQ lists, structured data)
   */
  const tRaw = (key, fallback = null) => {
    if (!key || typeof key !== 'string') return fallback;
    const keys = key.split('.');
    
    // 1. Try current language
    const currentDict = (translations && translations[language]) || (translations && translations['en']) || {};
    let val = currentDict;
    for (const k of keys) {
      if (val && typeof val === 'object' && k in val) {
        val = val[k];
      } else {
        val = undefined;
        break;
      }
    }

    if (val !== undefined) {
      return val;
    }

    // 2. Fallback to English dictionary
    const fallbackDict = (translations && translations['en']) || {};
    let fbVal = fallbackDict;
    for (const fk of keys) {
      if (fbVal && typeof fbVal === 'object' && fk in fbVal) {
        fbVal = fbVal[fk];
      } else {
        fbVal = undefined;
        break;
      }
    }

    if (fbVal !== undefined) {
      return fbVal;
    }

    return fallback;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t, tRaw, tObj: tRaw }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  return context;
}
