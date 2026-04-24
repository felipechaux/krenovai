"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { type Lang, t } from "@/lib/translations";

interface LanguageContextValue {
  lang: Lang;
  toggle: () => void;
  tx: (key: { es: string; en: string }) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Default to Spanish since LATAM is the primary market
  const [lang, setLang] = useState<Lang>("es");

  const toggle = useCallback(() => {
    setLang((prev) => (prev === "es" ? "en" : "es"));
  }, []);

  const tx = useCallback(
    (key: { es: string; en: string }) => key[lang],
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, toggle, tx }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}

export { t };
