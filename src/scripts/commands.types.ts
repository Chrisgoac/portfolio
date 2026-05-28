import type { Lang } from "@/i18n/types";

export type Theme = "phosphor" | "amber" | "ice";
export type SectionId = "experience" | "projects" | "skills" | "about" | "contact" | "hero";

export type Action =
  | { type: "scroll"; target: SectionId }
  | { type: "clear" }
  | { type: "open-url"; url: string }
  | { type: "set-lang"; lang: Lang }
  | { type: "set-theme"; theme: Theme }
  | { type: "copy"; text: string; toastKey: "copied" }
  | { type: "cycle-theme" }
  | { type: "render"; component: "skills-all" | "matrix" | "panic" | "help" | "project-detail"; props?: Record<string, unknown> };

export type Line = { text: string; tone?: "default" | "phosphor" | "cyan" | "amber" | "magenta" | "error" | "dim" };

export type CommandResult =
  | { kind: "text"; lines: Line[]; actions?: Action[] }
  | { kind: "action"; actions: Action[] }
  | { kind: "mixed"; lines: Line[]; actions: Action[] };

export type CommandCtx = {
  lang: Lang;
  history: string[];
  projectSlugs: string[];
};

export type CommandHandler = (args: string[], ctx: CommandCtx) => CommandResult;
