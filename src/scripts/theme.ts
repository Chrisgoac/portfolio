import type { Theme } from "./commands.types";

const KEY = "theme";
const CYCLE: Theme[] = ["phosphor", "amber", "ice"];
let current: Theme = "phosphor";

export function getTheme(): Theme { return current; }

export function setTheme(theme: Theme): void {
  current = theme;
  if (typeof document !== "undefined") document.documentElement.setAttribute("data-theme", theme);
  if (typeof localStorage !== "undefined") localStorage.setItem(KEY, theme);
}

export function cycleTheme(): Theme {
  const next = CYCLE[(CYCLE.indexOf(current) + 1) % CYCLE.length];
  setTheme(next);
  return next;
}

export function initTheme(): Theme {
  const stored = (typeof localStorage !== "undefined" && localStorage.getItem(KEY)) as Theme | null;
  const initial = stored && CYCLE.includes(stored) ? stored : "phosphor";
  setTheme(initial);
  return initial;
}
