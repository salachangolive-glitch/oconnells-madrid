"use client";

import { useEffect } from "react";

/** Sets <html lang> for nested locale segments (App Router has one root html). */
export function LangAttr({ lang }: { lang: "en" | "es" | "de" | "ca" | "nl" | "no" | "lt" | "tr" | "it" | "fr" }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}
