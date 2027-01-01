import React, { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState } from 'react';
import he from '../i18n/he';

const STORAGE_KEY = 'swim-advisor-language';
const LANGUAGES = ['en', 'he'];

const LanguageContext = createContext(null);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// The visitor's saved choice wins; otherwise follow the browser's language
const getInitialLanguage = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (LANGUAGES.includes(saved)) return saved;
  } catch {
    // Storage may be unavailable (e.g. blocked cookies)
  }
  return /^(he|iw)\b/i.test(window.navigator.language || '') ? 'he' : 'en';
};

/**
 * Translates an English source string. The English text is the key, so a string
 * without a translation falls back to English. `{name}` is filled from `values`.
 */
const translate = (language, text, values) => {
  if (typeof text !== 'string') return text;
  const key = text.replace(/\s+/g, ' ').trim();
  const result = (language === 'he' && he[key]) || text;
  return values ? result.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match) : result;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(getInitialLanguage);

  const setLanguage = useCallback((next) => {
    setLanguageState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice still applies until the page is closed
    }
  }, []);

  const t = useCallback((text, values) => translate(language, text, values), [language]);

  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'he' ? 'rtl' : 'ltr';
    document.title = t('Swim Advisor - Improve Your Swimming Technique');
  }, [language, t]);

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};
