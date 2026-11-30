"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";

// Site language: English or Hindi. The choice is remembered on the device
// (localStorage) and applied on every page. The Hindi copy comes from the
// "Divines Wellness – Hindi Translation (for review)" doc.

export type Lang = "en" | "hi";
export type Text = { en: string; hi: string };

const STORAGE_KEY = "dw-lang";

// The saved choice lives in localStorage; this tiny store lets React read it
// (and re-render when it changes, also across tabs).
const listeners = new Set<() => void>();

function readLang(): Lang {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "hi" ? "hi" : "en";
  } catch {
    return "en"; // storage blocked: stay in English
  }
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

function saveLang(l: Lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, l);
  } catch {
    /* ignore */
  }
  listeners.forEach((fn) => fn());
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (text: Text) => string };

const LanguageContext = createContext<Ctx>({
  lang: "en",
  setLang: () => {},
  t: (text) => text.en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Server render is always English; the browser then switches to the saved choice.
  const lang = useSyncExternalStore(subscribe, readLang, () => "en" as Lang);

  // Keep <html lang> in step so screen readers and fonts use the right language.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useCallback((text: Text) => text[lang] || text.en, [lang]);

  return <LanguageContext.Provider value={{ lang, setLang: saveLang, t }}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  return useContext(LanguageContext);
}

/** Inline text in the current language. Usable inside server components. */
export function T({ en, hi }: Text) {
  const { t } = useLang();
  return <>{t({ en, hi })}</>;
}
