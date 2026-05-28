import { History } from "./history";
import { complete } from "./autocomplete";
import { runCommand, listVerbs } from "./commands";
import { initLang, setLang, getLang, onLangChange } from "./i18n";
import { initTheme, setTheme, cycleTheme } from "./theme";
import { projects } from "@/data/projects";
import { es } from "@/i18n/es";
import { en } from "@/i18n/en";
import type { Line, Action, SectionId } from "./commands.types";
import type { Dict, Lang } from "@/i18n/types";

const dict: Record<Lang, Dict> = { es, en };

function $(sel: string) { return document.querySelector(sel) as HTMLElement | null; }

function prefersReducedMotion(): boolean {
  return typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function smoothBehavior(): ScrollBehavior {
  return prefersReducedMotion() ? "auto" : "smooth";
}

function applyTranslations(lang: Lang) {
  const d = dict[lang];
  document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n!;
    const v = key.split(".").reduce<unknown>((acc, k) => (acc as Record<string, unknown>)?.[k], d as unknown);
    if (typeof v === "string") el.textContent = v;
  });
  const esSelectors = ["[data-bullet-es]", "[data-desc-es]", "[data-role-es]", "[data-edu-es]", "[data-aw-es]", "[data-vib-es]", "[data-title-es]", "[data-emp-es]", "[data-label-es]", "[data-lang-es]"];
  const enSelectors = ["[data-bullet-en]", "[data-desc-en]", "[data-role-en]", "[data-edu-en]", "[data-aw-en]", "[data-vib-en]", "[data-title-en]", "[data-emp-en]", "[data-label-en]", "[data-lang-en]"];
  document.querySelectorAll<HTMLElement>(esSelectors.join(",")).forEach((el) => {
    el.classList.toggle("hidden", lang !== "es");
  });
  document.querySelectorAll<HTMLElement>(enSelectors.join(",")).forEach((el) => {
    el.classList.toggle("hidden", lang !== "en");
  });
}

function appendOutput(lines: Line[], echoed?: string) {
  const out = $("#output");
  if (!out) return;
  if (echoed !== undefined) {
    const div = document.createElement("div");
    div.innerHTML = `<span class="phosphor">chrisgoac@portfolio:~$</span> <span class="text-text">${escapeHtml(echoed)}</span>`;
    out.appendChild(div);
  }
  for (const line of lines) {
    const div = document.createElement("div");
    div.className = toneClass(line.tone);
    div.textContent = line.text;
    out.appendChild(div);
  }
  out.scrollIntoView({ behavior: smoothBehavior(), block: "end" });
}

function toneClass(tone?: Line["tone"]) {
  switch (tone) {
    case "phosphor": return "phosphor";
    case "cyan":     return "text-cyan";
    case "amber":    return "text-amber";
    case "magenta":  return "text-magenta";
    case "error":    return "text-error";
    case "dim":      return "phosphor-dim";
    default:         return "text-text";
  }
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]!));
}

function clearOutput() { const out = $("#output"); if (out) out.innerHTML = ""; }

function scrollTo(id: SectionId) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: smoothBehavior(), block: "start" });
}

function runMatrix() {
  if (prefersReducedMotion()) {
    const out = $("#output");
    if (out) {
      const d = document.createElement("div");
      d.className = "phosphor-dim";
      d.textContent = "matrix: skipped (reduced motion)";
      out.appendChild(d);
    }
    return;
  }
  const overlay = document.createElement("div");
  overlay.className = "fixed inset-0 z-[60] bg-bg/80";
  overlay.innerHTML = `<canvas id="matrix-canvas" class="w-full h-full"></canvas>`;
  document.body.appendChild(overlay);
  const cnv = overlay.querySelector("canvas") as HTMLCanvasElement;
  const ctx = cnv.getContext("2d")!;
  cnv.width = innerWidth; cnv.height = innerHeight;
  const cols = Math.floor(cnv.width / 14);
  const drops = new Array(cols).fill(0);
  const id = setInterval(() => {
    ctx.fillStyle = "rgba(10,14,10,0.06)";
    ctx.fillRect(0, 0, cnv.width, cnv.height);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--phosphor");
    ctx.font = "14px JetBrains Mono, monospace";
    drops.forEach((y, i) => {
      const c = String.fromCharCode(0x30A0 + Math.random() * 96);
      ctx.fillText(c, i * 14, y * 14);
      drops[i] = y > cnv.height / 14 + Math.random() * 50 ? 0 : y + 1;
    });
  }, 33);
  setTimeout(() => { clearInterval(id); overlay.remove(); }, 5000);
  overlay.addEventListener("click", () => { clearInterval(id); overlay.remove(); }, { once: true });
}

function runPanic() {
  const overlay = document.createElement("pre");
  overlay.className = "fixed inset-0 z-[60] bg-error text-bg p-6 font-mono text-xs whitespace-pre-wrap";
  overlay.textContent = `*** KERNEL PANIC ***\nrm -rf /\nunmount: read-only filesystem\nstack trace:\n  at sudo (you didn't think this through)\n  at portfolio.entrypoint\n  at human:1:1\n\n[press any key]`;
  document.body.appendChild(overlay);
  let dismissed = false;
  let timer: number | undefined;
  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    if (timer !== undefined) window.clearTimeout(timer);
    overlay.remove();
    const out = $("#output");
    if (out) {
      const d = document.createElement("div");
      d.className = "phosphor";
      d.textContent = dict[getLang()].commands.afterPanic;
      out.appendChild(d);
    }
    document.removeEventListener("keydown", dismiss);
    document.removeEventListener("pointerdown", dismiss);
  };
  setTimeout(() => { document.addEventListener("keydown", dismiss, { once: true }); document.addEventListener("pointerdown", dismiss, { once: true }); }, 200);
  timer = window.setTimeout(dismiss, 1800);
}

async function dispatch(actions: Action[]) {
  for (const a of actions) {
    if (a.type === "scroll") scrollTo(a.target);
    if (a.type === "clear")  clearOutput();
    if (a.type === "open-url") window.open(a.url, "_blank", "noopener");
    if (a.type === "set-lang") { setLang(a.lang); }
    if (a.type === "set-theme") { setTheme(a.theme); }
    if (a.type === "cycle-theme") { cycleTheme(); }
    if (a.type === "copy") {
      try { await navigator.clipboard.writeText(a.text); window.showToast?.(dict[getLang()].contact.copied); } catch {}
    }
    if (a.type === "render") {
      if (a.component === "skills-all") document.getElementById("skills-all")?.classList.remove("hidden");
      if (a.component === "matrix") runMatrix();
      if (a.component === "panic")  runPanic();
      if (a.component === "project-detail") {
        const slug = (a.props as { project?: string } | undefined)?.project;
        if (slug) {
          const card = document.getElementById(`project-${slug}`);
          if (card) {
            card.scrollIntoView({ behavior: smoothBehavior(), block: "center" });
            card.classList.add("ring-2", "ring-phosphor");
            setTimeout(() => card.classList.remove("ring-2", "ring-phosphor"), 1400);
          }
        }
      }
    }
  }
}

function run(input: string) {
  const result = runCommand(input, { lang: getLang(), history: hist.all(), projectSlugs: projects.map((p) => p.slug) });
  if (result.kind === "text")    appendOutput(result.lines, input);
  if (result.kind === "action")  { appendOutput([], input); dispatch(result.actions); }
  if (result.kind === "mixed")   { appendOutput(result.lines, input); dispatch(result.actions); }
}

const hist = new History(100);

function wirePrompt() {
  const input = document.getElementById("prompt-input") as HTMLInputElement | null;
  const form = document.getElementById("prompt-form") as HTMLFormElement | null;
  if (!input || !form) return;
  setTimeout(() => input.focus(), 800); // after boot

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value;
    hist.push(v);
    run(v);
    input.value = "";
    input.dispatchEvent(new Event("input"));
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp")   { const p = hist.prev(); if (p !== null) { input.value = p; input.dispatchEvent(new Event("input")); } e.preventDefault(); }
    if (e.key === "ArrowDown") { const n = hist.next(); input.value = n ?? ""; input.dispatchEvent(new Event("input")); e.preventDefault(); }
    if (e.key === "Tab") {
      const r = complete(input.value, { verbs: listVerbs(), projectSlugs: projects.map((p) => p.slug) });
      if (r.replacement) input.value = r.replacement;
      input.dispatchEvent(new Event("input"));
      e.preventDefault();
    }
    if (e.key === "l" && (e.ctrlKey || e.metaKey)) { clearOutput(); e.preventDefault(); }
    if (e.key === "c" && e.ctrlKey) {
      appendOutput([{ text: "^C", tone: "dim" }], input.value);
      input.value = "";
      e.preventDefault();
    }
  });

  // Click any non-interactive area in hero -> focus input
  document.getElementById("hero")?.addEventListener("click", (e) => {
    const t = e.target as HTMLElement;
    if (t.closest("a, button, input, [data-command]")) return;
    input.focus();
  });
}

function wireChips() {
  document.querySelectorAll<HTMLButtonElement>("[data-command]").forEach((btn) => {
    btn.addEventListener("click", () => run(btn.dataset.command!));
  });
}

function wireCopy() {
  document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(btn.dataset.copy!); window.showToast?.(dict[getLang()].contact.copied); } catch {}
    });
  });
}

function wireTopbar() {
  document.getElementById("lang-toggle")?.addEventListener("click", () => setLang(getLang() === "es" ? "en" : "es"));
  document.getElementById("help-toggle")?.addEventListener("click", () => run("help"));
  document.getElementById("palette-toggle")?.addEventListener("click", () => openPalette());

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openPalette(); }
  });
}

function openPalette() {
  const dlg = document.getElementById("palette") as HTMLDialogElement | null;
  if (!dlg) return;
  if (!dlg.open) dlg.showModal();
  const input = document.getElementById("palette-input") as HTMLInputElement | null;
  const list  = document.getElementById("palette-list");
  if (!input || !list) return;

  let items: string[] = [];
  let selected = 0;

  const highlight = () => {
    const btns = list.querySelectorAll<HTMLButtonElement>("button");
    btns.forEach((b, i) => b.classList.toggle("bg-bg-elevated", i === selected));
    btns[selected]?.scrollIntoView({ block: "nearest" });
  };

  const render = () => {
    const q = input.value.trim().toLowerCase();
    items = listVerbs().filter((v) => v.includes(q));
    list.innerHTML = items.map((v) => `<li><button type="button" class="w-full text-left px-3 py-1.5 hover:bg-bg-elevated text-cyan font-mono">${v}</button></li>`).join("");
    list.querySelectorAll<HTMLButtonElement>("button").forEach((b, i) => {
      b.addEventListener("click", () => { dlg.close(); run(items[i]); });
      b.addEventListener("mouseenter", () => { selected = i; highlight(); });
    });
    selected = 0;
    highlight();
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") { selected = Math.min(items.length - 1, selected + 1); highlight(); e.preventDefault(); }
    else if (e.key === "ArrowUp") { selected = Math.max(0, selected - 1); highlight(); e.preventDefault(); }
    else if (e.key === "Enter") {
      if (items[selected]) { dlg.close(); run(items[selected]); }
      e.preventDefault();
    }
  };

  const onBackdropClick = (e: MouseEvent) => { if (e.target === dlg) dlg.close(); };
  const cleanup = () => {
    input.removeEventListener("keydown", onKey);
    dlg.removeEventListener("click", onBackdropClick);
    dlg.removeEventListener("close", cleanup);
  };

  input.value = ""; render();
  input.oninput = render;
  input.focus();
  input.addEventListener("keydown", onKey);
  dlg.addEventListener("click", onBackdropClick);
  dlg.addEventListener("close", cleanup, { once: true });
}

export function bootHost() {
  initTheme();
  const lang = initLang();
  applyTranslations(lang);
  onLangChange(applyTranslations);
  wirePrompt();
  wireChips();
  wireCopy();
  wireTopbar();
}
