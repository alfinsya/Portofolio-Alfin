"use client";

import {
  createContext,
  useContext,
  useEffect,
  useTransition,
  type ReactNode,
} from "react";
import { changeLanguage } from "@/app/actions/language";
import type { Language } from "@/lib/language";
import { translator } from "@/data/translations";

const LanguageContext = createContext<Language>("en");
export function LanguageProvider({
  language,
  children,
}: {
  language: Language;
  children: ReactNode;
}) {
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  return (
    <LanguageContext.Provider value={language}>
      {children}
    </LanguageContext.Provider>
  );
}
export function useLanguage() {
  const language = useContext(LanguageContext);
  return { language, t: translator(language) };
}
export function LanguageToggle() {
  const { language, t } = useLanguage();
  const [pending, startTransition] = useTransition();
  const next = language === "en" ? "id" : "en";
  return (
    <button
      className="icon-button language-toggle mono"
      type="button"
      disabled={pending}
      aria-busy={pending}
      aria-label={t(
        next === "id" ? "Switch to Indonesian" : "Switch to English",
      )}
      title={t(next === "id" ? "Switch to Indonesian" : "Switch to English")}
      onClick={() =>
        startTransition(async () => {
          await changeLanguage(next);
        })
      }
    >
      <span lang="en" className={language === "en" ? "is-active" : undefined}>
        EN
      </span>
      <span aria-hidden="true">/</span>
      <span lang="id" className={language === "id" ? "is-active" : undefined}>
        ID
      </span>
    </button>
  );
}
