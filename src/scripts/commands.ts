import { tokenize } from "./parser";
import type { CommandCtx, CommandHandler, CommandResult, Line, Action, Theme } from "./commands.types";
import { es } from "@/i18n/es";
import { en } from "@/i18n/en";
import { about } from "@/data/about";

const dict = { es, en };
const t = (ctx: CommandCtx) => dict[ctx.lang];

const text = (lines: Line[]): CommandResult => ({ kind: "text", lines });
const action = (...actions: Action[]): CommandResult => ({ kind: "action", actions });
const mixed = (lines: Line[], actions: Action[]): CommandResult => ({ kind: "mixed", lines, actions });

const THEME_CYCLE: Theme[] = ["phosphor", "amber", "ice"];
let themeIndex = 0;

const handlers: Record<string, CommandHandler> = {
  help: (_a, ctx) => {
    const h = t(ctx).commands.help;
    const lines: Line[] = [{ text: h.title, tone: "phosphor" }, { text: "" }];
    for (const cat of h.categories) {
      lines.push({ text: `[${cat.name}]`, tone: "dim" });
      for (const e of cat.entries) {
        lines.push({ text: `  ${e.cmd.padEnd(16)}  ${e.desc}` });
      }
      lines.push({ text: "" });
    }
    return text(lines);
  },

  whoami: (_a, ctx) => text([
    { text: `${about.name} — ${ctx.lang === "es" ? about.role.es : about.role.en}`, tone: "phosphor" },
    { text: `${about.location} · ${about.handle}` },
  ]),

  experience: () => action({ type: "scroll", target: "experience" }),
  exp:        () => action({ type: "scroll", target: "experience" }),
  projects:   () => action({ type: "scroll", target: "projects" }),
  ls: (args) => {
    if (args[0] === "projects") return action({ type: "scroll", target: "projects" });
    return text([{ text: "usage: ls projects", tone: "error" }]);
  },
  skills: (args) => {
    if (args[0] === "--all") return mixed([], [{ type: "scroll", target: "skills" }, { type: "render", component: "skills-all" }]);
    return action({ type: "scroll", target: "skills" });
  },
  about:   () => action({ type: "scroll", target: "about" }),
  contact: () => action({ type: "scroll", target: "contact" }),
  cat: (args) => {
    if (args[0] === "about.md") return action({ type: "scroll", target: "about" });
    const m = /^projects\/(.+)$/.exec(args[0] ?? "");
    if (m) return mixed([], [{ type: "scroll", target: "projects" }, { type: "render", component: "skills-all", props: { project: m[1] } }]);
    return text([{ text: `cat: ${args.join(" ")}: no such file`, tone: "error" }]);
  },

  open: (args) => {
    const target = args[0];
    if (target === "github")   return action({ type: "open-url", url: about.github });
    if (target === "linkedin") return action({ type: "open-url", url: about.linkedin });
    if (target === "cv")       return action({ type: "open-url", url: "/cv.pdf" });
    return text([{ text: `open: unknown target "${target ?? ""}"`, tone: "error" }]);
  },

  clear: () => action({ type: "clear" }),
  cls:   () => action({ type: "clear" }),

  history: (_a, ctx) => text(ctx.history.map((c, i) => ({ text: `${String(i + 1).padStart(3)}  ${c}` }))),
  date:    () => text([{ text: new Date().toString() }]),
  echo:    (args) => text([{ text: args.join(" ") }]),

  theme: (_a, ctx) => {
    themeIndex = (themeIndex + 1) % THEME_CYCLE.length;
    const theme = THEME_CYCLE[themeIndex];
    return mixed([{ text: `theme: ${theme}`, tone: "phosphor" }], [{ type: "set-theme", theme }]);
  },

  lang: (args, ctx) => {
    const next = args[0] === "en" ? "en" : args[0] === "es" ? "es" : null;
    if (!next) return text([{ text: "usage: lang es | lang en", tone: "error" }]);
    return mixed([{ text: `lang: ${next}`, tone: "phosphor" }], [{ type: "set-lang", lang: next }]);
  },

  sudo: (_a, ctx) => text([{ text: t(ctx).commands.sudoDenied, tone: "error" }]),

  vim:   (_a, ctx) => text([{ text: t(ctx).commands.editorWars, tone: "amber" }]),
  emacs: (_a, ctx) => text([{ text: t(ctx).commands.editorWars, tone: "amber" }]),
  nano:  (_a, ctx) => text([{ text: t(ctx).commands.editorWars, tone: "amber" }]),

  rm: (args, ctx) => {
    if (args[0] === "-rf" && args[1] === "/") {
      return mixed(
        [{ text: t(ctx).commands.panic, tone: "error" }],
        [{ type: "render", component: "panic" }],
      );
    }
    return text([{ text: "rm: missing operand", tone: "error" }]);
  },

  matrix: () => mixed([], [{ type: "render", component: "matrix" }]),

  hire: () => action({ type: "open-url", url: `mailto:${about.email}?subject=${encodeURIComponent("Re: hiring you")}` }),

  copy: (args, ctx) => {
    const text2 = args.join(" ");
    if (!text2) return text([{ text: "usage: copy <text>", tone: "error" }]);
    return mixed([{ text: t(ctx).contact.copied, tone: "phosphor" }], [{ type: "copy", text: text2, toastKey: "copied" }]);
  },
};

export function listVerbs(): string[] { return Object.keys(handlers); }

export function runCommand(input: string, ctx: CommandCtx): CommandResult {
  const tokens = tokenize(input);
  if (tokens.length === 0) return text([]);
  const verb = tokens[0];
  const handler = handlers[verb];
  if (!handler) return text([{ text: t(ctx).commands.notFound(verb), tone: "error" }]);
  return handler(tokens.slice(1), ctx);
}
