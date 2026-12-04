"use client";

import { createContext, useContext } from "react";

export const LangContext = createContext({ lang: "en", t: null });

export function LangProvider({ lang, t, children }) {
  return <LangContext.Provider value={{ lang, t }}>{children}</LangContext.Provider>;
}

/** Client hook: { lang, t }. Falls back to English if no provider. */
export function useLang() {
  const ctx = useContext(LangContext);
  return ctx;
}
