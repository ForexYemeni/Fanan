'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { DICTIONARIES, type AppLocale, type Dictionary } from './dictionaries';

interface LanguageContextValue {
  locale: AppLocale;
  dict: Dictionary;
  setLocale: (next: AppLocale) => void;
  toggleLocale: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  children,
  initialLocale = 'ar',
}: {
  children: React.ReactNode;
  initialLocale?: AppLocale;
}) {
  const [locale, setLocaleState] = useState<AppLocale>(initialLocale);

  const setLocale = (next: AppLocale) => {
    setLocaleState(next);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next;
      document.documentElement.dir = DICTIONARIES[next].dir;
    }
  };

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = DICTIONARIES[locale].dir;
  }, [locale]);

  const toggleLocale = () => {
    setLocale(locale === 'ar' ? 'en' : 'ar');
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        dict: DICTIONARIES[locale],
        setLocale,
        toggleLocale,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      locale: 'ar',
      dict: DICTIONARIES.ar,
      setLocale: () => {},
      toggleLocale: () => {},
    };
  }
  return ctx;
}
