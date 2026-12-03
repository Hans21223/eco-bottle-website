import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Lang, LocalizedText } from '../types/content';
import { SITE_DOCUMENT_TITLE } from './uiStrings';

const STORAGE_KEY = 'smart-eco-bottle-lang';

function normalizeLang(value: string | null | undefined): Lang | null {
  if (!value) return null;
  const lower = value.trim().toLowerCase();
  if (lower === 'th') return 'th';
  if (lower === 'en') return 'en';
  if (lower === 'jp' || lower === 'ja') return 'jp';
  return null;
}

function getInitialLanguage(): Lang {
  if (typeof window === 'undefined') return 'th';

  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = normalizeLang(params.get('lang'));
    if (fromUrl) return fromUrl;

    const fromStorage = normalizeLang(window.localStorage.getItem(STORAGE_KEY));
    if (fromStorage) return fromStorage;
  } catch {
    // Ignore storage/URL access issues in restricted contexts
  }

  return 'th';
}

export interface LanguageContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  t: (text: LocalizedText) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(getInitialLanguage);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    } catch {
      // Non-fatal in sandboxed or file:// environments
    }
  }, []);

  useEffect(() => {
    const htmlLang = lang === 'jp' ? 'ja' : lang;
    document.documentElement.lang = htmlLang;
    document.title = SITE_DOCUMENT_TITLE[lang];
  }, [lang]);

  const t = useCallback(
    (text: LocalizedText): string => {
      return text[lang] || text.en || text.th;
    },
    [lang]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, t }),
    [lang, setLang, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
