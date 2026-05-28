import type { Lang } from "@/i18n/types";

const KEY = "lang";
let current: Lang = "es";
const subs = new Set<(l: Lang) => void>();

export function detectLang(): Lang {
  const stored = (typeof localStorage !== "undefined" && localStorage.getItem(KEY)) as Lang | null;
  if (stored === "es" || stored === "en") return stored;
  const nav = typeof navigator !== "undefined" ? navigator.language : "";
  if (nav.toLowerCase().startsWith("en")) return "en";
  return "es";
}

export function getLang(): Lang { return current; }

export function setLang(lang: Lang): void {
  if (current === lang && typeof document !== "undefined" && document.documentElement.lang === lang) return;
  current = lang;
  if (typeof document !== "undefined") document.documentElement.lang = lang;
  if (typeof localStorage !== "undefined") localStorage.setItem(KEY, lang);
  subs.forEach((fn) => fn(lang));
}

export function onLangChange(fn: (l: Lang) => void): () => void {
  subs.add(fn);
  return () => subs.delete(fn);
}

export function initLang(): Lang {
  const lang = detectLang();
  setLang(lang);
  return lang;
}
