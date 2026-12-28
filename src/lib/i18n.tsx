import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { ta } from "./ta";

export type Lang = "en" | "ta";
const KEY = "qs-lang";

const LanguageContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({
  lang: "en",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  // The server and the first client render are English; the saved choice applies after.
  const [lang, setState] = useState<Lang>("en");

  useEffect(() => {
    if (window.localStorage.getItem(KEY) === "ta") setState("ta");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    window.localStorage.setItem(KEY, next);
    setState(next);
  }, []);

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}

/** t("English text") returns the Tamil text when Tamil is chosen, else the English. */
export function useT() {
  const { lang } = useContext(LanguageContext);
  return useCallback(
    (text: string, values?: Record<string, string | number>) => {
      let out = lang === "ta" ? (ta[text] ?? text) : text;
      for (const [key, value] of Object.entries(values ?? {})) {
        out = out.replace(`{${key}}`, String(value));
      }
      return out;
    },
    [lang],
  );
}
