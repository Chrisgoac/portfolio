# Terminal Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rewrite `chrisgoac.dev` as a playable terminal portfolio per `docs/superpowers/specs/2026-05-28-terminal-portfolio-design.md`.

**Architecture:** Astro 4 static site. A pure TypeScript terminal engine (parser, history, autocomplete, output buffer) lives independently of the DOM and is unit-tested with Vitest. A thin host layer in `pages/index.astro` mounts the engine to a real `<input>`, subscribes to `CommandResult` events, and performs side effects (scroll, open URL, set theme, set language, render output). Content sections double as both static markup (for SEO and scrollers) and command outputs. All visible strings flow through an `i18n` runtime, autodetect ES/EN with ES fallback. Atmosphere (scanlines, noise, CRT glow) is CSS-only.

**Tech Stack:** Astro 4, Tailwind 3, TypeScript strict, Vitest + jsdom for engine tests. No animation or component libraries. Self-hosted JetBrains Mono Variable. Sharp (devDependency only) to rasterize the OG image once.

---

## Phase 0 — Foundations

### Task 0.1: Install Vitest and test setup

**Files:**
- Modify: `package.json`
- Create: `vitest.config.ts`
- Create: `tests/setup.ts`

- [ ] **Step 1: Add deps**

Run:
```bash
pnpm add -D vitest@^1.6.0 jsdom@^24.0.0 @vitest/ui@^1.6.0
```

- [ ] **Step 2: Add scripts to `package.json`**

In `package.json`, inside `"scripts"`, add:
```json
"test": "vitest run",
"test:watch": "vitest",
"test:ui": "vitest --ui"
```

- [ ] **Step 3: Create `vitest.config.ts`**

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    include: ["tests/**/*.test.ts"],
    globals: false,
  },
  resolve: {
    alias: {
      "@": new URL("./src", import.meta.url).pathname,
    },
  },
});
```

- [ ] **Step 4: Create `tests/setup.ts`**

```ts
import { afterEach } from "vitest";

afterEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});
```

- [ ] **Step 5: Verify Vitest runs**

Run: `pnpm test`
Expected: "No test files found" — exits 0 (or non-zero with "no tests"; either way, vitest binary works).

- [ ] **Step 6: Commit**

```bash
git add package.json pnpm-lock.yaml vitest.config.ts tests/setup.ts
git commit -m "chore: add vitest with jsdom for engine tests"
```

---

### Task 0.2: Wipe old components, create new directory tree

**Files:**
- Delete: `src/components/AboutMe.astro`, `src/components/FirstAbout.astro`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/Section.astro`, `src/components/Social.astro`, `src/components/LinkButton.astro`, `src/components/Experience.astro`, `src/components/ExperienceItem.astro`, `src/components/Projects.astro`
- Keep: `src/components/icons/*` (all icons), `src/layouts/Layout.astro` (will rewrite later), `src/pages/index.astro` (will rewrite later), `public/christian.webp`, `public/projects/*.webp`
- Create directories: `src/components/{terminal,sections,primitives,effects}`, `src/scripts`, `src/data`, `src/i18n`, `src/styles`

- [ ] **Step 1: Delete the old top-level components**

```bash
rm src/components/AboutMe.astro src/components/FirstAbout.astro src/components/Header.astro src/components/Footer.astro src/components/Section.astro src/components/Social.astro src/components/LinkButton.astro src/components/Experience.astro src/components/ExperienceItem.astro src/components/Projects.astro
```

- [ ] **Step 2: Make the new directories**

```bash
mkdir -p src/components/terminal src/components/sections src/components/primitives src/components/effects src/scripts src/data src/i18n src/styles
```

- [ ] **Step 3: Temporarily blank `pages/index.astro` so build does not fail**

Overwrite `src/pages/index.astro` with:
```astro
---
---
<!doctype html>
<html lang="es">
<head><meta charset="utf-8"/><title>WIP</title></head>
<body>rebuilding…</body>
</html>
```

- [ ] **Step 4: Verify the project still builds**

Run: `pnpm build`
Expected: build succeeds (the old Layout.astro will be unused; that is fine).

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "chore: drop legacy components, scaffold new directory tree"
```

---

### Task 0.3: Self-host JetBrains Mono Variable

**Files:**
- Create: `public/fonts/JetBrainsMono[wght].woff2`
- Create: `public/fonts/JetBrainsMono-Italic[wght].woff2`

- [ ] **Step 1: Download the variable woff2 files**

Run:
```bash
mkdir -p public/fonts
curl -sL -o public/fonts/JetBrainsMono.woff2 \
  https://github.com/JetBrains/JetBrainsMono/raw/v2.304/fonts/variable/JetBrainsMono%5Bwght%5D.ttf
```

If the `.ttf` is what is exposed by the repo, install the conversion tool and convert in place:
```bash
pnpm dlx ttf2woff2 public/fonts/JetBrainsMono.woff2 > /tmp/JBM.woff2 && mv /tmp/JBM.woff2 public/fonts/JetBrainsMono.woff2
```

(If `pnpm dlx ttf2woff2` is not available, alternative: use the prebuilt `.woff2` from fontsource:)
```bash
curl -sL -o public/fonts/JetBrainsMono.woff2 \
  https://cdn.jsdelivr.net/fontsource/fonts/jetbrains-mono:vf@latest/latin-wght-normal.woff2
```

- [ ] **Step 2: Verify file exists and is non-trivial in size**

Run: `ls -lh public/fonts/JetBrainsMono.woff2`
Expected: file is between 50 KB and 200 KB.

- [ ] **Step 3: Commit**

```bash
git add public/fonts
git commit -m "chore: self-host JetBrains Mono variable woff2"
```

---

### Task 0.4: Design tokens and global CSS

**Files:**
- Create: `src/styles/globals.css`

- [ ] **Step 1: Write `src/styles/globals.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@font-face {
  font-family: "JetBrains Mono";
  font-style: normal;
  font-weight: 100 800;
  font-display: swap;
  src: url("/fonts/JetBrainsMono.woff2") format("woff2-variations");
}

:root {
  --bg:            #0A0E0A;
  --bg-elevated:   #11161A;
  --phosphor:      #5BFF6A;
  --phosphor-dim:  #3DAA47;
  --amber:         #FFB347;
  --cyan:          #5BD6FF;
  --magenta:       #FF6BD6;
  --text:          #C7D0C8;
  --text-dim:      #7A857C;
  --error:         #FF5B5B;
  --border:        rgba(91, 255, 106, 0.15);
  --glow:          0 0 8px var(--phosphor);
  color-scheme: dark;
}

[data-theme="amber"] {
  --phosphor:     #FFB347;
  --phosphor-dim: #B57C2F;
  --border:       rgba(255, 179, 71, 0.18);
  --glow:         0 0 8px var(--phosphor);
}

[data-theme="ice"] {
  --phosphor:     #A4E7FF;
  --phosphor-dim: #4F9DBF;
  --border:       rgba(164, 231, 255, 0.18);
  --glow:         0 0 8px var(--phosphor);
}

html, body {
  background: var(--bg);
  color: var(--text);
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-feature-settings: "calt" 1, "liga" 1, "ss01" 1;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

html { scroll-behavior: smooth; }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }

::selection { background: var(--phosphor); color: var(--bg); }
*:focus-visible { outline: 2px solid var(--phosphor); outline-offset: 2px; border-radius: 2px; }

.crt-glow { text-shadow: var(--glow); }
.phosphor { color: var(--phosphor); }
.phosphor-dim { color: var(--phosphor-dim); }
.text-amber { color: var(--amber); }
.text-cyan { color: var(--cyan); }
.text-magenta { color: var(--magenta); }
.text-error { color: var(--error); }

.cursor-blink::after {
  content: "█";
  margin-left: 2px;
  animation: blink 1.06s step-end infinite;
  color: var(--phosphor);
}
@keyframes blink { 50% { opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  .cursor-blink::after { animation: none; }
}

.scanlines {
  position: fixed; inset: 0; pointer-events: none; z-index: 50;
  background: repeating-linear-gradient(
    to bottom,
    transparent 0,
    transparent 2px,
    rgba(0, 0, 0, 0.06) 2px,
    rgba(0, 0, 0, 0.06) 3px
  );
  mix-blend-mode: multiply;
}

.noise {
  position: fixed; inset: 0; pointer-events: none; z-index: 49; opacity: 0.03;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}

.vignette {
  position: fixed; inset: 0; pointer-events: none; z-index: 48;
  background: radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%);
}

.skip-link {
  position: absolute; left: -9999px; top: 0;
  background: var(--phosphor); color: var(--bg);
  padding: 0.5rem 0.75rem; font-weight: 700; z-index: 100;
}
.skip-link:focus { left: 0.5rem; top: 0.5rem; }
```

- [ ] **Step 2: Commit**

```bash
git add src/styles/globals.css
git commit -m "feat(styles): add design tokens, CRT effects, and base typography"
```

---

### Task 0.5: Extend Tailwind with tokens

**Files:**
- Modify: `tailwind.config.mjs`

- [ ] **Step 1: Replace the file with**

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        "bg-elevated": "var(--bg-elevated)",
        phosphor: "var(--phosphor)",
        "phosphor-dim": "var(--phosphor-dim)",
        amber: "var(--amber)",
        cyan: "var(--cyan)",
        magenta: "var(--magenta)",
        text: "var(--text)",
        "text-dim": "var(--text-dim)",
        error: "var(--error)",
        border: "var(--border)",
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tight: "-0.02em",
      },
    },
  },
  plugins: [],
};
```

- [ ] **Step 2: Commit**

```bash
git add tailwind.config.mjs
git commit -m "feat(tailwind): expose design tokens as utility classes"
```

---

## Phase 1 — Data layer

### Task 1.1: About data

**Files:**
- Create: `src/data/about.ts`

- [ ] **Step 1: Write the file**

```ts
export const about = {
  name: "Christian González Acosta",
  handle: "chrisgoac",
  location: "L'Hospitalet de Llobregat, Catalunya",
  pronouns: "he/him",
  role: { es: "Fullstack Developer @ Fagron Genomics", en: "Fullstack Developer @ Fagron Genomics" },
  education: { es: "DAW + Bioinformática · INS Provençana", en: "Web Dev + Bioinformatics · INS Provençana" },
  awards: [
    { es: "Mejor expediente SMX-1 (2021) · INS Provençana", en: "Top academic record SMX-1 (2021) · INS Provençana" },
    { es: "Mejor expediente SMX-2 (2022) · INS Provençana", en: "Top academic record SMX-2 (2022) · INS Provençana" },
  ],
  certs: [
    { name: "Programación en Python", issuer: "Udemy", year: 2022 },
    { name: "Bash scripting y automatización", issuer: "OpenWebinars", year: 2022 },
  ],
  languages: [
    { code: "es", label: { es: "español", en: "spanish" }, level: { es: "nativo", en: "native" } },
    { code: "ca", label: { es: "català", en: "catalan" }, level: { es: "nativo", en: "native" } },
    { code: "en", label: { es: "inglés", en: "english" }, level: { es: "C1", en: "C1" } },
  ],
  vibes: { es: "backend, terminales, automatización, biología", en: "backend, terminals, automation, biology" },
  email: "contacto@chrisgoac.dev",
  linkedin: "https://linkedin.com/in/chrisgoac",
  github: "https://github.com/chrisgoac",
  photo: "/christian.webp",
} as const;

export type About = typeof about;
```

- [ ] **Step 2: Commit**

```bash
git add src/data/about.ts
git commit -m "feat(data): add structured about data"
```

---

### Task 1.2: Experience data

**Files:**
- Create: `src/data/experience.ts`

- [ ] **Step 1: Write the file**

```ts
export type Experience = {
  slug: string;
  startYear: number;
  startMonth: number;
  endYear?: number;
  endMonth?: number;
  ongoing?: boolean;
  title: { es: string; en: string };
  company: string;
  location: string;
  employment: { es: string; en: string };
  bullets: { es: string; en: string }[];
};

export const experience: Experience[] = [
  {
    slug: "fagron-2026",
    startYear: 2026, startMonth: 1, ongoing: true,
    title: { es: "PHP Developer", en: "PHP Developer" },
    company: "Fagron Genomics",
    location: "Terrassa · Híbrido",
    employment: { es: "Jornada completa", en: "Full-time" },
    bullets: [
      { es: "Desarrollo backend en PHP para plataformas de genética clínica.",
        en: "Backend PHP development for clinical genetics platforms." },
    ],
  },
  {
    slug: "bsc-2025",
    startYear: 2025, startMonth: 4, endYear: 2026, endMonth: 1,
    title: { es: "Fullstack Developer", en: "Fullstack Developer" },
    company: "Barcelona Supercomputing Center",
    location: "Barcelona",
    employment: { es: "Jornada completa", en: "Full-time" },
    bullets: [
      { es: "Continué el desarrollo de herramientas para datos genómicos sobre Flask + React.",
        en: "Continued building genomic-data tools on Flask + React." },
    ],
  },
  {
    slug: "godo-2022",
    startYear: 2022, startMonth: 3, endYear: 2025, endMonth: 4,
    title: { es: "Systems Operator", en: "Systems Operator" },
    company: "Grupo Godó de Comunicación",
    location: "Barcelona",
    employment: { es: "Jornada completa", en: "Full-time" },
    bullets: [
      { es: "Gestión de incidencias críticas y de respuesta inmediata en aplicaciones corporativas.",
        en: "Handled critical and immediate-response incidents on corporate apps." },
      { es: "Deploys de aplicaciones corporativas y administración de Linux y Windows.",
        en: "Deployed corporate apps and administered Linux and Windows." },
      { es: "Gestión de máquinas virtuales con vCenter y monitorización con Zabbix.",
        en: "Managed VMs via vCenter and monitored infrastructure with Zabbix." },
    ],
  },
  {
    slug: "bsc-2024",
    startYear: 2024, startMonth: 1, endYear: 2024, endMonth: 6,
    title: { es: "Fullstack Developer", en: "Fullstack Developer" },
    company: "Barcelona Supercomputing Center",
    location: "Barcelona · Híbrido",
    employment: { es: "Prácticas", en: "Internship" },
    bullets: [
      { es: "Diseñé y desarrollé YieldDB, una aplicación para introducción y verificación masiva de datos genómicos.",
        en: "Designed and built YieldDB, an app for bulk genomic-data entry and validation." },
      { es: "Backend en Python/Flask con API para la gestión eficiente de los datos.",
        en: "Backend in Python/Flask with an API for efficient data management." },
      { es: "Frontend en React, interfaz adaptable para grandes volúmenes de datos.",
        en: "Frontend in React, adaptive UI for large data volumes." },
    ],
  },
  {
    slug: "deltion-2022",
    startYear: 2022, startMonth: 5, endYear: 2022, endMonth: 6,
    title: { es: "Helpdesk Technician", en: "Helpdesk Technician" },
    company: "Deltion College",
    location: "Zwolle, Países Bajos",
    employment: { es: "Jornada completa", en: "Full-time" },
    bullets: [
      { es: "Atención directa a usuario para incidencias técnicas.",
        en: "Direct end-user support for technical incidents." },
      { es: "Montaje y reparación de equipos.",
        en: "Hardware assembly and repair." },
    ],
  },
  {
    slug: "diagonal-2022",
    startYear: 2022, startMonth: 2, endYear: 2022, endMonth: 3,
    title: { es: "Microcomputer Technician", en: "Microcomputer Technician" },
    company: "Diagonal Informática",
    location: "Barcelona",
    employment: { es: "Jornada parcial", en: "Part-time" },
    bullets: [
      { es: "Mantenimiento informático y sitios WordPress.",
        en: "IT maintenance and WordPress sites." },
    ],
  },
  {
    slug: "solid-2021",
    startYear: 2021, startMonth: 9, endYear: 2022, endMonth: 1,
    title: { es: "Microcomputer Technician", en: "Microcomputer Technician" },
    company: "Solid Solucions Informàtiques",
    location: "Barcelona",
    employment: { es: "Prácticas", en: "Internship" },
    bullets: [
      { es: "Resolución de incidencias y soporte técnico.",
        en: "Incident resolution and technical support." },
    ],
  },
];
```

- [ ] **Step 2: Commit**

```bash
git add src/data/experience.ts
git commit -m "feat(data): add experience timeline records"
```

---

### Task 1.3: Projects data

**Files:**
- Create: `src/data/projects.ts`

- [ ] **Step 1: Write the file**

```ts
export type ProjectTag = "react" | "flask" | "sqlite" | "tailwind" | "azure" | "postgres" | "docker" | "blast";

export type Project = {
  slug: string;
  title: string;
  year: number;
  status: "live" | "archived";
  href: string;
  repo?: string;
  image: string;
  description: { es: string; en: string };
  stack: ProjectTag[];
  domain: string;
};

export const projects: Project[] = [
  {
    slug: "yielddb",
    title: "YieldDB",
    year: 2024,
    status: "live",
    href: "https://yielddb.bsc.es/",
    image: "/projects/yielddb.webp",
    domain: "yielddb.bsc.es",
    description: {
      es: "Plataforma colaborativa para compartir datos experimentales de expresión de proteínas: condiciones, métodos, resultados. Aborda la falta de bases de datos curadas que limita las herramientas predictivas basadas en IA.",
      en: "Collaborative platform for sharing protein-expression experimental data: conditions, methods, results. Tackles the gap in curated datasets that limits effective AI-powered predictive tools.",
    },
    stack: ["react", "flask", "sqlite", "tailwind"],
  },
  {
    slug: "biocloudlabs",
    title: "BioCloudLabs",
    year: 2024,
    status: "live",
    href: "https://biocloudlabs.es",
    repo: "https://github.com/BioCloudLabs/website",
    image: "/projects/biocloudlabs.webp",
    domain: "biocloudlabs.es",
    description: {
      es: "Despliegue automatizado en la nube de aplicaciones ómicas de pago por uso, empezando por BLAST, para análisis masivos puntuales con necesidades de alto rendimiento.",
      en: "Automated cloud deployment of pay-per-use omics applications, starting with BLAST, for massive point-in-time analyses with high-performance requirements.",
    },
    stack: ["react", "flask", "azure", "postgres", "docker", "tailwind"],
  },
];
```

- [ ] **Step 2: Commit**

```bash
git add src/data/projects.ts
git commit -m "feat(data): add projects records"
```

---

### Task 1.4: Skills data

**Files:**
- Create: `src/data/skills.ts`

- [ ] **Step 1: Write the file**

```ts
export type SkillCategoryId =
  | "languages" | "frameworks" | "databases" | "cloud" | "systems" | "bio";

export type SkillCategory = {
  id: SkillCategoryId;
  label: { es: string; en: string };
  weight: number;            // 0..1, perceived strength for the bar
  items: string[];           // displayed chips
};

export const skills: SkillCategory[] = [
  { id: "languages",  label: { es: "lenguajes",        en: "languages"   }, weight: 0.85,
    items: ["python", "typescript", "javascript", "php", "sql", "pl/sql", "html", "css", "xml"] },
  { id: "frameworks", label: { es: "frameworks",       en: "frameworks"  }, weight: 0.72,
    items: ["flask", "react", "laravel", "astro"] },
  { id: "databases",  label: { es: "bases de datos",   en: "databases"   }, weight: 0.65,
    items: ["postgresql", "mongodb", "sqlite", "mariadb"] },
  { id: "cloud",      label: { es: "cloud & devops",   en: "cloud & devops" }, weight: 0.55,
    items: ["azure", "aws", "aws iot", "cloudflare", "docker", "git"] },
  { id: "systems",    label: { es: "sistemas",         en: "systems"     }, weight: 0.78,
    items: ["linux", "bash", "vcenter", "zabbix", "windows"] },
  { id: "bio",        label: { es: "bioinformática / data", en: "bioinformatics / data" }, weight: 0.45,
    items: ["blast", "pandas", "plotly", "pytest", "genomic data"] },
];
```

- [ ] **Step 2: Commit**

```bash
git add src/data/skills.ts
git commit -m "feat(data): add skills categories with editorial weights"
```

---

### Task 1.5: i18n dictionaries

**Files:**
- Create: `src/i18n/es.ts`
- Create: `src/i18n/en.ts`
- Create: `src/i18n/types.ts`

- [ ] **Step 1: Create `src/i18n/types.ts`**

```ts
export type Lang = "es" | "en";

export type Dict = {
  meta: { title: string; description: string };
  topbar: { lang: string; cmd: string; help: string; status: string };
  hero: {
    tagline1: string;
    tagline2: string;
    chipsLabel: string;
    chips: string[];                     // command labels in this language
    lastLogin: string;                   // prefix; date appended dynamically
    promptHint: string;                  // mobile "tap to type" hint
  };
  sections: {
    experience: string;
    projects: string;
    skills: string;
    about: string;
    contact: string;
  };
  experience: { onPresent: string; expand: string; collapse: string };
  projects: { lsTitle: string; preview: string; code: string; live: string };
  skills: { topHint: string; allHint: string; chipsTitle: string };
  about: {
    nameKey: string; locationKey: string; pronounsKey: string; roleKey: string;
    formacionKey: string; awardsKey: string; certsKey: string; languagesKey: string; vibesKey: string;
    photoCaption: string;
  };
  contact: { preferred: string; email: string; linkedin: string; github: string; schedule: string; copy: string; copied: string };
  commands: {
    notFound: (cmd: string) => string;
    panic: string; afterPanic: string;
    sudoDenied: string;
    editorWars: string;
    permissionDenied: string;
    cleared: string;
    welcome: string;
    help: { title: string; categories: { name: string; entries: { cmd: string; desc: string }[] }[] };
  };
  footer: { line: string };
};
```

- [ ] **Step 2: Create `src/i18n/es.ts`**

```ts
import type { Dict } from "./types";

export const es: Dict = {
  meta: {
    title: "Christian González Acosta — Fullstack Developer",
    description: "Portfolio terminal de Christian González Acosta: fullstack developer, backend y bioinformática, Barcelona.",
  },
  topbar: { lang: "ES|EN", cmd: "⌘K", help: "?", status: "online" },
  hero: {
    tagline1: "Fullstack developer. Backend y bioinformática.",
    tagline2: "Construyendo cosas en Fagron Genomics, desde Barcelona.",
    chipsLabel: "prueba un comando",
    chips: ["help", "whoami", "experience", "projects", "skills", "about", "contact", "open github", "open linkedin", "clear"],
    lastLogin: "Última conexión:",
    promptHint: "toca aquí para escribir",
  },
  sections: { experience: "experiencia", projects: "proyectos", skills: "skills", about: "sobre mí", contact: "contacto" },
  experience: { onPresent: "actualidad", expand: "expandir", collapse: "colapsar" },
  projects: { lsTitle: "proyectos", preview: "preview", code: "code", live: "live" },
  skills: { topHint: "type `skills --all` para ver el listado completo", allHint: "categorías", chipsTitle: "todo el stack" },
  about: {
    nameKey: "nombre", locationKey: "ubicación", pronounsKey: "pronombres", roleKey: "rol",
    formacionKey: "formación", awardsKey: "premios", certsKey: "certificaciones",
    languagesKey: "idiomas", vibesKey: "vibes",
    photoCaption: "foto: última build conocida",
  },
  contact: {
    preferred: "email", email: "email", linkedin: "linkedin", github: "github",
    schedule: "schedule (próximamente)", copy: "copiar", copied: "copiado al portapapeles ✓",
  },
  commands: {
    notFound: (cmd) => `command not found: ${cmd}. prueba 'help'.`,
    panic: "*** KERNEL PANIC: rm -rf /  *** unrecoverable",
    afterPanic: "just kidding 🤘",
    sudoDenied: "permission denied: nice try.",
    editorWars: "aquí no peleamos esa guerra. press q to exit.",
    permissionDenied: "permission denied.",
    cleared: "",
    welcome: "bienvenido. escribe `help` para empezar.",
    help: {
      title: "comandos disponibles",
      categories: [
        { name: "navegación", entries: [
          { cmd: "experience", desc: "ver experiencia laboral" },
          { cmd: "projects",   desc: "ver proyectos" },
          { cmd: "skills",     desc: "ver skills" },
          { cmd: "about",      desc: "sobre mí" },
          { cmd: "contact",    desc: "contacto" },
        ] },
        { name: "utilidad", entries: [
          { cmd: "help",   desc: "esta ayuda" },
          { cmd: "whoami", desc: "una línea de bio" },
          { cmd: "clear",  desc: "limpiar pantalla" },
          { cmd: "history",desc: "comandos anteriores" },
          { cmd: "date",   desc: "fecha actual" },
          { cmd: "theme",  desc: "cambia paleta (phosphor/amber/ice)" },
          { cmd: "lang",   desc: "lang es | lang en" },
        ] },
        { name: "enlaces", entries: [
          { cmd: "open github",   desc: "abrir mi GitHub" },
          { cmd: "open linkedin", desc: "abrir mi LinkedIn" },
          { cmd: "hire",          desc: "abrir email de contacto" },
        ] },
      ],
    },
  },
  footer: { line: "EOF · chrisgoac.dev · v2.0.0" },
};
```

- [ ] **Step 3: Create `src/i18n/en.ts`**

```ts
import type { Dict } from "./types";

export const en: Dict = {
  meta: {
    title: "Christian González Acosta — Fullstack Developer",
    description: "Terminal portfolio of Christian González Acosta: fullstack developer, backend and bioinformatics, based in Barcelona.",
  },
  topbar: { lang: "ES|EN", cmd: "⌘K", help: "?", status: "online" },
  hero: {
    tagline1: "Fullstack developer. Backend-leaning, bioinformatics-curious.",
    tagline2: "Currently building things at Fagron Genomics in Barcelona.",
    chipsLabel: "try a command",
    chips: ["help", "whoami", "experience", "projects", "skills", "about", "contact", "open github", "open linkedin", "clear"],
    lastLogin: "Last login:",
    promptHint: "tap here to type",
  },
  sections: { experience: "experience", projects: "projects", skills: "skills", about: "about", contact: "contact" },
  experience: { onPresent: "present", expand: "expand", collapse: "collapse" },
  projects: { lsTitle: "projects", preview: "preview", code: "code", live: "live" },
  skills: { topHint: "type `skills --all` for the full list", allHint: "categories", chipsTitle: "full stack" },
  about: {
    nameKey: "name", locationKey: "location", pronounsKey: "pronouns", roleKey: "role",
    formacionKey: "education", awardsKey: "awards", certsKey: "certs",
    languagesKey: "languages", vibesKey: "vibes",
    photoCaption: "photo: latest known build",
  },
  contact: {
    preferred: "email", email: "email", linkedin: "linkedin", github: "github",
    schedule: "schedule (coming soon)", copy: "copy", copied: "copied to clipboard ✓",
  },
  commands: {
    notFound: (cmd) => `command not found: ${cmd}. try 'help'.`,
    panic: "*** KERNEL PANIC: rm -rf /  *** unrecoverable",
    afterPanic: "just kidding 🤘",
    sudoDenied: "permission denied: nice try.",
    editorWars: "we don't fight that war here. press q to exit.",
    permissionDenied: "permission denied.",
    cleared: "",
    welcome: "welcome. type `help` to start.",
    help: {
      title: "available commands",
      categories: [
        { name: "navigation", entries: [
          { cmd: "experience", desc: "view work experience" },
          { cmd: "projects",   desc: "view projects" },
          { cmd: "skills",     desc: "view skills" },
          { cmd: "about",      desc: "about me" },
          { cmd: "contact",    desc: "contact info" },
        ] },
        { name: "utility", entries: [
          { cmd: "help",   desc: "this help" },
          { cmd: "whoami", desc: "one-line bio" },
          { cmd: "clear",  desc: "clear screen" },
          { cmd: "history",desc: "previous commands" },
          { cmd: "date",   desc: "current date" },
          { cmd: "theme",  desc: "cycle palette (phosphor/amber/ice)" },
          { cmd: "lang",   desc: "lang es | lang en" },
        ] },
        { name: "links", entries: [
          { cmd: "open github",   desc: "open my GitHub" },
          { cmd: "open linkedin", desc: "open my LinkedIn" },
          { cmd: "hire",          desc: "open contact email" },
        ] },
      ],
    },
  },
  footer: { line: "EOF · chrisgoac.dev · v2.0.0" },
};
```

- [ ] **Step 4: Commit**

```bash
git add src/i18n/
git commit -m "feat(i18n): add ES and EN dictionaries"
```

---

## Phase 2 — Engine (pure TypeScript, TDD)

### Task 2.1: Tokenizer

**Files:**
- Create: `src/scripts/parser.ts`
- Create: `tests/parser.test.ts`

- [ ] **Step 1: Write the failing test**

`tests/parser.test.ts`:
```ts
import { describe, it, expect } from "vitest";
import { tokenize } from "@/scripts/parser";

describe("tokenize", () => {
  it("splits on whitespace", () => {
    expect(tokenize("ls projects")).toEqual(["ls", "projects"]);
  });
  it("collapses multiple spaces", () => {
    expect(tokenize("  cat   about.md  ")).toEqual(["cat", "about.md"]);
  });
  it("returns empty array for blank input", () => {
    expect(tokenize("   ")).toEqual([]);
  });
  it("lowercases the verb only", () => {
    expect(tokenize("OPEN GitHub")).toEqual(["open", "GitHub"]);
  });
  it("treats quoted args as one token", () => {
    expect(tokenize('echo "hello world"')).toEqual(["echo", "hello world"]);
  });
});
```

- [ ] **Step 2: Run, expect failure**

Run: `pnpm test -- parser`
Expected: imports fail (file does not exist).

- [ ] **Step 3: Implement `src/scripts/parser.ts`**

```ts
export function tokenize(input: string): string[] {
  const out: string[] = [];
  const trimmed = input.trim();
  if (!trimmed) return out;
  const re = /"([^"]*)"|(\S+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(trimmed)) !== null) out.push(m[1] ?? m[2]);
  if (out.length > 0) out[0] = out[0].toLowerCase();
  return out;
}
```

- [ ] **Step 4: Run, expect pass**

Run: `pnpm test -- parser`
Expected: 5 passing.

- [ ] **Step 5: Commit**

```bash
git add src/scripts/parser.ts tests/parser.test.ts
git commit -m "feat(engine): tokenize terminal input"
```

---

### Task 2.2: History module

**Files:**
- Create: `src/scripts/history.ts`
- Create: `tests/history.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, it, expect, beforeEach } from "vitest";
import { History } from "@/scripts/history";

describe("History", () => {
  let h: History;
  beforeEach(() => { h = new History(5); });

  it("pushes entries", () => {
    h.push("a"); h.push("b");
    expect(h.all()).toEqual(["a", "b"]);
  });

  it("does not push empty or duplicate consecutive", () => {
    h.push(""); h.push("a"); h.push("a"); h.push("  "); h.push("b");
    expect(h.all()).toEqual(["a", "b"]);
  });

  it("enforces max size", () => {
    ["1", "2", "3", "4", "5", "6"].forEach((x) => h.push(x));
    expect(h.all()).toEqual(["2", "3", "4", "5", "6"]);
  });

  it("navigates back/forward with prev/next", () => {
    ["a", "b", "c"].forEach((x) => h.push(x));
    expect(h.prev()).toBe("c");
    expect(h.prev()).toBe("b");
    expect(h.prev()).toBe("a");
    expect(h.prev()).toBe("a"); // clamped
    expect(h.next()).toBe("b");
    expect(h.next()).toBe("c");
    expect(h.next()).toBeNull();    // past newest
  });

  it("resetCursor jumps back to bottom", () => {
    ["a", "b"].forEach((x) => h.push(x));
    h.prev(); h.resetCursor();
    expect(h.next()).toBeNull();
  });
});
```

- [ ] **Step 2: Run, expect failure**

- [ ] **Step 3: Implement `src/scripts/history.ts`**

```ts
export class History {
  private items: string[] = [];
  private cursor: number;
  constructor(private max = 100) { this.cursor = -1; }

  push(raw: string): void {
    const s = raw.trim();
    if (!s) return;
    if (this.items[this.items.length - 1] === s) return;
    this.items.push(s);
    if (this.items.length > this.max) this.items.shift();
    this.cursor = this.items.length;
  }
  all(): string[] { return [...this.items]; }
  prev(): string | null {
    if (this.items.length === 0) return null;
    if (this.cursor > 0) this.cursor--;
    return this.items[this.cursor] ?? null;
  }
  next(): string | null {
    if (this.cursor >= this.items.length - 1) {
      this.cursor = this.items.length;
      return null;
    }
    this.cursor++;
    return this.items[this.cursor];
  }
  resetCursor(): void { this.cursor = this.items.length; }
}
```

- [ ] **Step 4: Run, expect 5 passing**

- [ ] **Step 5: Commit**

```bash
git add src/scripts/history.ts tests/history.test.ts
git commit -m "feat(engine): command history with bounded buffer and cursor nav"
```

---

### Task 2.3: Autocomplete

**Files:**
- Create: `src/scripts/autocomplete.ts`
- Create: `tests/autocomplete.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, it, expect } from "vitest";
import { complete } from "@/scripts/autocomplete";

const verbs = ["help", "whoami", "experience", "projects", "skills", "about", "contact", "clear", "history", "open", "theme", "lang", "hire"];

describe("complete", () => {
  it("returns matching verb when prefix is unique", () => {
    expect(complete("hel", { verbs, projectSlugs: [] })).toEqual({ replacement: "help", suggestions: ["help"] });
  });
  it("returns common prefix when multiple match", () => {
    expect(complete("h", { verbs, projectSlugs: [] })).toEqual({ replacement: "h", suggestions: ["help", "history", "hire"] });
  });
  it("completes `open ` arguments", () => {
    const r = complete("open g", { verbs, projectSlugs: [] });
    expect(r.suggestions).toContain("github");
  });
  it("completes `cat projects/<slug>`", () => {
    const r = complete("cat projects/y", { verbs, projectSlugs: ["yielddb", "biocloudlabs"] });
    expect(r.replacement).toBe("cat projects/yielddb");
  });
  it("returns empty on blank", () => {
    expect(complete("", { verbs, projectSlugs: [] })).toEqual({ replacement: "", suggestions: [] });
  });
});
```

- [ ] **Step 2: Run, expect failure**

- [ ] **Step 3: Implement `src/scripts/autocomplete.ts`**

```ts
export type CompleteCtx = { verbs: string[]; projectSlugs: string[] };
export type CompleteResult = { replacement: string; suggestions: string[] };

const OPEN_TARGETS = ["github", "linkedin", "cv"];

function commonPrefix(strs: string[]): string {
  if (strs.length === 0) return "";
  let p = strs[0];
  for (const s of strs.slice(1)) {
    while (!s.startsWith(p)) p = p.slice(0, -1);
  }
  return p;
}

export function complete(input: string, ctx: CompleteCtx): CompleteResult {
  if (!input.trim()) return { replacement: "", suggestions: [] };
  const m = /^cat\s+projects\/(\S*)$/.exec(input);
  if (m) {
    const matches = ctx.projectSlugs.filter((s) => s.startsWith(m[1]));
    if (matches.length === 1) return { replacement: `cat projects/${matches[0]}`, suggestions: matches };
    return { replacement: `cat projects/${commonPrefix(matches)}`, suggestions: matches };
  }
  const openM = /^open\s+(\S*)$/.exec(input);
  if (openM) {
    const matches = OPEN_TARGETS.filter((t) => t.startsWith(openM[1]));
    if (matches.length === 1) return { replacement: `open ${matches[0]}`, suggestions: matches };
    return { replacement: `open ${commonPrefix(matches)}`, suggestions: matches };
  }
  const verbMatches = ctx.verbs.filter((v) => v.startsWith(input));
  if (verbMatches.length === 1) return { replacement: verbMatches[0], suggestions: verbMatches };
  return { replacement: commonPrefix(verbMatches) || input, suggestions: verbMatches };
}
```

- [ ] **Step 4: Run, expect 5 passing**

- [ ] **Step 5: Commit**

```bash
git add src/scripts/autocomplete.ts tests/autocomplete.test.ts
git commit -m "feat(engine): prefix-based autocompletion for verbs and arguments"
```

---

### Task 2.4: Commands registry — result types

**Files:**
- Create: `src/scripts/commands.types.ts`

- [ ] **Step 1: Write the file**

```ts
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
  | { type: "render"; component: "skills-all" | "matrix" | "panic" | "help"; props?: Record<string, unknown> };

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
```

- [ ] **Step 2: Commit**

```bash
git add src/scripts/commands.types.ts
git commit -m "feat(engine): define command result and action types"
```

---

### Task 2.5: Commands registry — handlers (TDD)

**Files:**
- Create: `src/scripts/commands.ts`
- Create: `tests/commands.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, it, expect } from "vitest";
import { runCommand, listVerbs } from "@/scripts/commands";

const ctx = { lang: "es" as const, history: [], projectSlugs: ["yielddb", "biocloudlabs"] };

describe("runCommand", () => {
  it("returns not-found for unknown verb", () => {
    const r = runCommand("flibble", ctx);
    expect(r.kind).toBe("text");
    if (r.kind === "text") expect(r.lines[0].tone).toBe("error");
  });

  it("ignores blank input", () => {
    const r = runCommand("", ctx);
    expect(r.kind).toBe("text");
    if (r.kind === "text") expect(r.lines).toEqual([]);
  });

  it("help returns multi-line help text", () => {
    const r = runCommand("help", ctx);
    if (r.kind !== "text") throw new Error("expected text");
    expect(r.lines.length).toBeGreaterThan(5);
  });

  it("clear emits a clear action", () => {
    const r = runCommand("clear", ctx);
    if (r.kind !== "action") throw new Error("expected action");
    expect(r.actions[0]).toEqual({ type: "clear" });
  });

  it("experience emits scroll action", () => {
    const r = runCommand("experience", ctx);
    if (r.kind !== "action") throw new Error("expected action");
    expect(r.actions).toContainEqual({ type: "scroll", target: "experience" });
  });

  it("open github emits open-url", () => {
    const r = runCommand("open github", ctx);
    if (r.kind !== "action") throw new Error("expected action");
    expect(r.actions[0]).toMatchObject({ type: "open-url" });
  });

  it("theme emits set-theme cycling", () => {
    const r = runCommand("theme", ctx);
    if (r.kind !== "mixed") throw new Error("expected mixed");
    expect(r.actions[0].type).toBe("set-theme");
  });

  it("lang en emits set-lang en", () => {
    const r = runCommand("lang en", ctx);
    if (r.kind !== "mixed") throw new Error("expected mixed");
    expect(r.actions[0]).toEqual({ type: "set-lang", lang: "en" });
  });

  it("rm -rf / emits render panic action", () => {
    const r = runCommand("rm -rf /", ctx);
    if (r.kind !== "mixed") throw new Error("expected mixed");
    expect(r.actions[0]).toMatchObject({ type: "render", component: "panic" });
  });

  it("listVerbs returns a stable verb list", () => {
    const v = listVerbs();
    expect(v).toContain("help");
    expect(v).toContain("experience");
    expect(v).toContain("matrix");
  });
});
```

- [ ] **Step 2: Run, expect failure**

- [ ] **Step 3: Implement `src/scripts/commands.ts`**

```ts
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
```

- [ ] **Step 4: Run, expect all passing**

Run: `pnpm test -- commands`
Expected: 10 passing.

- [ ] **Step 5: Commit**

```bash
git add src/scripts/commands.ts tests/commands.test.ts
git commit -m "feat(engine): command registry with handlers and action-emitting design"
```

---

### Task 2.6: i18n runtime

**Files:**
- Create: `src/scripts/i18n.ts`
- Create: `tests/i18n.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, it, expect, beforeEach, vi } from "vitest";
import { detectLang, setLang, getLang, onLangChange } from "@/scripts/i18n";

describe("i18n", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.lang = "";
  });

  it("detects es from navigator language", () => {
    Object.defineProperty(navigator, "language", { value: "es-ES", configurable: true });
    expect(detectLang()).toBe("es");
  });

  it("falls back to es when language is unknown", () => {
    Object.defineProperty(navigator, "language", { value: "fr-FR", configurable: true });
    expect(detectLang()).toBe("es");
  });

  it("detects en for english navigators", () => {
    Object.defineProperty(navigator, "language", { value: "en-US", configurable: true });
    expect(detectLang()).toBe("en");
  });

  it("prefers stored lang over navigator", () => {
    localStorage.setItem("lang", "en");
    Object.defineProperty(navigator, "language", { value: "es-ES", configurable: true });
    expect(detectLang()).toBe("en");
  });

  it("setLang updates html lang attribute and persists", () => {
    setLang("en");
    expect(getLang()).toBe("en");
    expect(document.documentElement.lang).toBe("en");
    expect(localStorage.getItem("lang")).toBe("en");
  });

  it("onLangChange fires subscribers", () => {
    const spy = vi.fn();
    onLangChange(spy);
    setLang("en");
    expect(spy).toHaveBeenCalledWith("en");
  });
});
```

- [ ] **Step 2: Run, expect failure**

- [ ] **Step 3: Implement `src/scripts/i18n.ts`**

```ts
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
```

- [ ] **Step 4: Run, expect all passing**

- [ ] **Step 5: Commit**

```bash
git add src/scripts/i18n.ts tests/i18n.test.ts
git commit -m "feat(engine): i18n runtime with detect/set/persist/subscribe"
```

---

### Task 2.7: Theme runtime

**Files:**
- Create: `src/scripts/theme.ts`
- Create: `tests/theme.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, it, expect, beforeEach } from "vitest";
import { setTheme, getTheme, cycleTheme, initTheme } from "@/scripts/theme";

describe("theme", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
  });

  it("defaults to phosphor", () => {
    expect(initTheme()).toBe("phosphor");
    expect(document.documentElement.getAttribute("data-theme")).toBe("phosphor");
  });

  it("setTheme persists and updates DOM", () => {
    setTheme("amber");
    expect(getTheme()).toBe("amber");
    expect(localStorage.getItem("theme")).toBe("amber");
    expect(document.documentElement.getAttribute("data-theme")).toBe("amber");
  });

  it("cycleTheme rotates phosphor -> amber -> ice -> phosphor", () => {
    setTheme("phosphor");
    expect(cycleTheme()).toBe("amber");
    expect(cycleTheme()).toBe("ice");
    expect(cycleTheme()).toBe("phosphor");
  });

  it("initTheme reads stored value", () => {
    localStorage.setItem("theme", "ice");
    expect(initTheme()).toBe("ice");
  });
});
```

- [ ] **Step 2: Run, expect failure**

- [ ] **Step 3: Implement `src/scripts/theme.ts`**

```ts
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
```

- [ ] **Step 4: Run, expect all passing**

- [ ] **Step 5: Commit**

```bash
git add src/scripts/theme.ts tests/theme.test.ts
git commit -m "feat(engine): theme runtime with cycle and persistence"
```

---

## Phase 3 — Layout shell

### Task 3.1: Layout.astro rewrite

**Files:**
- Modify: `src/layouts/Layout.astro` (full replace)

- [ ] **Step 1: Replace the file with**

```astro
---
import "@/styles/globals.css";
import { ViewTransitions } from "astro:transitions";
import Topbar from "@/components/terminal/Topbar.astro";
import Scanlines from "@/components/effects/Scanlines.astro";
import NoiseOverlay from "@/components/effects/NoiseOverlay.astro";

interface Props { title: string; description: string; lang?: "es" | "en"; }
const { title, description, lang = "es" } = Astro.props;
---
<!doctype html>
<html lang={lang}>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width" />
    <meta name="description" content={description} />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="preload" as="font" type="font/woff2" href="/fonts/JetBrainsMono.woff2" crossorigin />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:image" content="/og.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <title>{title}</title>
    <ViewTransitions />
    <script type="text/partytown" async src="https://www.googletagmanager.com/gtag/js?id=G-HKX2CCEFFL"></script>
    <script type="text/partytown" define:vars={{}}>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-HKX2CCEFFL');
    </script>
  </head>
  <body class="bg-bg text-text antialiased min-h-screen">
    <a href="#main" class="skip-link">skip to content</a>
    <NoiseOverlay />
    <Scanlines />
    <div class="vignette"></div>
    <Topbar />
    <main id="main" class="px-4 md:px-8 max-w-5xl mx-auto">
      <slot />
    </main>
    <footer class="px-4 md:px-8 max-w-5xl mx-auto py-12 text-text-dim text-sm border-t border-border mt-24">
      <span data-i18n="footer.line"></span>
    </footer>
  </body>
</html>
```

- [ ] **Step 2: Commit**

```bash
git add src/layouts/Layout.astro
git commit -m "feat(layout): rewrite shell with topbar, effects, skip link, OG meta"
```

---

### Task 3.2: Effects components

**Files:**
- Create: `src/components/effects/Scanlines.astro`
- Create: `src/components/effects/NoiseOverlay.astro`

- [ ] **Step 1: Create `Scanlines.astro`**

```astro
---
---
<div class="scanlines" aria-hidden="true"></div>
```

- [ ] **Step 2: Create `NoiseOverlay.astro`**

```astro
---
---
<div class="noise" aria-hidden="true"></div>
```

- [ ] **Step 3: Commit**

```bash
git add src/components/effects/
git commit -m "feat(effects): scanlines and noise overlays"
```

---

### Task 3.3: Topbar component

**Files:**
- Create: `src/components/terminal/Topbar.astro`

- [ ] **Step 1: Write the file**

```astro
---
import { es } from "@/i18n/es";
const t = es; // SSR default; updated client-side
---
<header
  id="topbar"
  class="sticky top-0 z-30 flex items-center justify-between px-4 md:px-8 py-2 border-b border-border bg-bg/70 backdrop-blur supports-[backdrop-filter]:bg-bg/40"
>
  <div class="flex items-center gap-3 text-text-dim text-xs">
    <span class="flex gap-1" aria-hidden="true">
      <span class="size-2 rounded-full bg-error/70"></span>
      <span class="size-2 rounded-full bg-amber/70"></span>
      <span class="size-2 rounded-full bg-phosphor/70"></span>
    </span>
    <span class="font-mono">chrisgoac@portfolio: ~</span>
  </div>
  <div class="flex items-center gap-2 text-xs font-mono">
    <button id="lang-toggle" class="px-2 py-1 border border-border rounded hover:bg-bg-elevated transition">
      <span data-i18n="topbar.lang">{t.topbar.lang}</span>
    </button>
    <button id="palette-toggle" class="px-2 py-1 border border-border rounded hover:bg-bg-elevated transition" aria-label="Command palette">
      {t.topbar.cmd}
    </button>
    <button id="help-toggle" class="px-2 py-1 border border-border rounded hover:bg-bg-elevated transition" aria-label="Help">
      {t.topbar.help}
    </button>
  </div>
</header>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/terminal/Topbar.astro
git commit -m "feat(terminal): topbar with mac dots, lang toggle, palette, help"
```

---

## Phase 4 — Hero terminal

### Task 4.1: AsciiLogo

**Files:**
- Create: `src/components/terminal/AsciiLogo.astro`

- [ ] **Step 1: Write the file**

```astro
---
const big = `
  ██████ ██   ██ ██████  ██ ███████  ██████  ██████  ██████  ██  ██████
 ██      ██   ██ ██   ██ ██ ██      ██    ██ ██       ██  ██ ██ ██
 ██      ███████ ██████  ██ ███████ ██    ██ ██   ███ ██████  ██ ██
 ██      ██   ██ ██   ██ ██      ██ ██    ██ ██    ██ ██  ██  ██ ██
  ██████ ██   ██ ██   ██ ██ ███████  ██████  ██████  ██   ██ ██  ██████
`;
const small = `
 chris@goac
`;
---
<div class="ascii-logo crt-glow phosphor font-mono leading-[1.05] select-none" aria-label="chrisgoac">
  <pre class="hidden md:block text-[10px] lg:text-xs whitespace-pre">{big}</pre>
  <pre class="md:hidden text-2xl whitespace-pre">{small}</pre>
</div>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/terminal/AsciiLogo.astro
git commit -m "feat(terminal): ascii logo with responsive variants"
```

---

### Task 4.2: BootSequence

**Files:**
- Create: `src/components/terminal/BootSequence.astro`

- [ ] **Step 1: Write the file**

```astro
---
---
<div id="boot" class="font-mono text-sm phosphor-dim py-6 space-y-1" aria-hidden="true">
  <p class="opacity-0 boot-line" style="animation-delay: 0ms;">&gt; booting…</p>
  <p class="opacity-0 boot-line" style="animation-delay: 180ms;">&gt; loading modules… [terminal] [i18n] [theme]</p>
  <p class="opacity-0 boot-line" style="animation-delay: 360ms;">&gt; ready.</p>
</div>

<style>
  .boot-line { animation: bootIn 220ms ease-out forwards; }
  @keyframes bootIn { to { opacity: 1; transform: translateY(0); } from { opacity: 0; transform: translateY(2px); } }
  @media (prefers-reduced-motion: reduce) {
    .boot-line { animation: none; opacity: 1 !important; }
  }
</style>

<script>
  const root = document.getElementById("boot");
  if (root) {
    const skip = () => { root.style.display = "none"; document.removeEventListener("keydown", skip); document.removeEventListener("pointerdown", skip); };
    setTimeout(skip, 700);
    document.addEventListener("keydown", skip, { once: true });
    document.addEventListener("pointerdown", skip, { once: true });
    if (sessionStorage.getItem("booted") === "1") skip();
    sessionStorage.setItem("booted", "1");
  }
</script>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/terminal/BootSequence.astro
git commit -m "feat(terminal): boot sequence with skip-on-input and session memoization"
```

---

### Task 4.3: Prompt component

**Files:**
- Create: `src/components/terminal/Prompt.astro`

- [ ] **Step 1: Write the file**

```astro
---
---
<form id="prompt-form" class="font-mono text-sm flex items-center gap-2" autocomplete="off">
  <label for="prompt-input" class="phosphor select-none">chrisgoac@portfolio:~$</label>
  <span class="relative flex-1">
    <input
      id="prompt-input"
      name="cmd"
      type="text"
      spellcheck="false"
      autocapitalize="off"
      autocorrect="off"
      class="w-full bg-transparent outline-none text-text caret-transparent"
      aria-label="terminal input"
    />
    <span id="prompt-caret" class="cursor-blink absolute pointer-events-none" aria-hidden="true"></span>
  </span>
</form>

<script>
  const input = document.getElementById("prompt-input") as HTMLInputElement | null;
  const caret = document.getElementById("prompt-caret") as HTMLSpanElement | null;
  if (input && caret) {
    const ch = 8.4; // approx char width in px at base size
    const updateCaret = () => {
      const pos = input.selectionStart ?? input.value.length;
      caret.style.left = `${pos * ch}px`;
    };
    input.addEventListener("input", updateCaret);
    input.addEventListener("keyup", updateCaret);
    input.addEventListener("click", updateCaret);
    input.addEventListener("focus", () => caret.classList.add("cursor-blink"));
    input.addEventListener("blur", () => caret.classList.remove("cursor-blink"));
    updateCaret();
  }
</script>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/terminal/Prompt.astro
git commit -m "feat(terminal): prompt input with positioned blinking block caret"
```

---

### Task 4.4: Command chips and primitives

**Files:**
- Create: `src/components/primitives/CommandChip.astro`
- Create: `src/components/primitives/Toast.astro`
- Create: `src/components/primitives/StackPill.astro`

- [ ] **Step 1: Create `CommandChip.astro`**

```astro
---
const { cmd } = Astro.props as { cmd: string };
---
<button
  type="button"
  data-command={cmd}
  class="command-chip inline-flex items-center px-2.5 py-1 rounded border border-border text-cyan font-mono text-xs hover:bg-bg-elevated hover:border-phosphor transition"
>
  {cmd}
</button>
```

- [ ] **Step 2: Create `Toast.astro`**

```astro
---
---
<div
  id="toast"
  role="status"
  aria-live="polite"
  class="fixed bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 rounded border border-phosphor bg-bg-elevated phosphor font-mono text-sm opacity-0 transition-opacity duration-200 z-40 pointer-events-none"
></div>
<script>
  declare global { interface Window { showToast?: (msg: string) => void; } }
  const el = document.getElementById("toast")!;
  let h: number | undefined;
  window.showToast = (msg: string) => {
    el.textContent = msg;
    el.style.opacity = "1";
    if (h) window.clearTimeout(h);
    h = window.setTimeout(() => { el.style.opacity = "0"; }, 1600);
  };
</script>
```

- [ ] **Step 3: Create `StackPill.astro`**

```astro
---
const { name } = Astro.props as { name: string };
---
<span class="inline-flex items-center px-2 py-0.5 rounded border border-border text-text-dim font-mono text-[11px] uppercase tracking-tight">
  {name}
</span>
```

- [ ] **Step 4: Commit**

```bash
git add src/components/primitives/
git commit -m "feat(primitives): command chip, toast and stack pill"
```

---

### Task 4.5: Hero section

**Files:**
- Create: `src/components/sections/Hero.astro`

- [ ] **Step 1: Write the file**

```astro
---
import AsciiLogo from "@/components/terminal/AsciiLogo.astro";
import BootSequence from "@/components/terminal/BootSequence.astro";
import Prompt from "@/components/terminal/Prompt.astro";
import CommandChip from "@/components/primitives/CommandChip.astro";
import { es } from "@/i18n/es";
const t = es;
---
<section id="hero" class="pt-10 md:pt-16 pb-12 border-b border-border">
  <BootSequence />
  <AsciiLogo />

  <div class="mt-6 font-mono text-sm space-y-1 max-w-3xl">
    <p class="text-text"><span class="phosphor">&gt;</span> <span data-i18n="hero.tagline1">{t.hero.tagline1}</span></p>
    <p class="text-text"><span class="phosphor">&gt;</span> <span data-i18n="hero.tagline2">{t.hero.tagline2}</span></p>
  </div>

  <div class="mt-6 border border-border rounded p-3 max-w-3xl">
    <div class="text-text-dim text-xs font-mono mb-2" data-i18n="hero.chipsLabel">{t.hero.chipsLabel}</div>
    <div class="flex flex-wrap gap-2">
      {t.hero.chips.map((c) => <CommandChip cmd={c} />)}
    </div>
  </div>

  <div class="mt-6 text-text-dim text-xs font-mono">
    <span data-i18n="hero.lastLogin">{t.hero.lastLogin}</span>
    <span id="last-login-date"></span>
    · v2.0.0 ·
    <span class="phosphor">●</span> <span data-i18n="topbar.status">{t.topbar.status}</span>
  </div>

  <div class="mt-8 max-w-3xl">
    <Prompt />
  </div>

  <div id="output" aria-live="polite" class="mt-4 font-mono text-sm space-y-1 max-w-3xl"></div>
</section>

<script>
  const dateEl = document.getElementById("last-login-date");
  if (dateEl) dateEl.textContent = " " + new Date().toISOString().slice(0, 10) + " ";
</script>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/sections/Hero.astro
git commit -m "feat(sections): hero with logo, taglines, command chips, prompt and output"
```

---

## Phase 5 — Content sections

### Task 5.1: Experience section

**Files:**
- Create: `src/components/sections/Experience.astro`

- [ ] **Step 1: Write the file**

```astro
---
import { experience } from "@/data/experience";
import { es } from "@/i18n/es";
const t = es;
const monthFmt = (m: number) => String(m).padStart(2, "0");
---
<section id="experience" class="py-12 scroll-mt-20">
  <h2 class="font-mono text-xs phosphor-dim mb-6">
    <span class="phosphor">$</span> cat experience.log
  </h2>
  <ol class="relative font-mono text-sm">
    {experience.map((e, i) => {
      const start = `${monthFmt(e.startMonth)}/${e.startYear}`;
      const end = e.ongoing ? t.experience.onPresent : (e.endYear ? `${monthFmt(e.endMonth!)}/${e.endYear}` : "");
      return (
        <li class="relative grid md:grid-cols-[140px_1fr] gap-3 md:gap-6 pb-8 pl-6 md:pl-0 border-l border-border md:border-0">
          <span class="absolute md:static -left-[5px] top-1 md:top-0 size-2.5 rounded-full bg-phosphor shadow-[0_0_8px_var(--phosphor)]"></span>
          <div class="text-text-dim text-xs md:text-sm">
            <div>{start}</div>
            <div class="opacity-70">{end}</div>
          </div>
          <details class="group">
            <summary class="cursor-pointer list-none">
              <span class="phosphor">{e.title.es}</span>
              <span class="text-text"> · {e.company}</span>
              <div class="text-text-dim text-xs">{e.location} · {e.employment.es}</div>
            </summary>
            <ul class="mt-2 list-none space-y-1">
              {e.bullets.map((b) => (
                <li class="text-text"><span class="phosphor-dim">›</span> <span data-bullet-es>{b.es}</span><span data-bullet-en class="hidden">{b.en}</span></li>
              ))}
            </ul>
          </details>
        </li>
      );
    })}
  </ol>
</section>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/sections/Experience.astro
git commit -m "feat(sections): experience timeline with expandable bullets"
```

---

### Task 5.2: Projects section

**Files:**
- Create: `src/components/sections/Projects.astro`

- [ ] **Step 1: Write the file**

```astro
---
import { projects } from "@/data/projects";
import StackPill from "@/components/primitives/StackPill.astro";
---
<section id="projects" class="py-12 scroll-mt-20">
  <h2 class="font-mono text-xs phosphor-dim mb-4">
    <span class="phosphor">$</span> ls projects/
  </h2>
  <pre class="font-mono text-xs text-text-dim mb-6">total {projects.length}
{projects.map((p) => `drwxr-xr-x  ${p.slug.padEnd(16)} ${p.year}  [${p.status}]   ${p.domain}`).join("\n")}</pre>

  <div class="grid md:grid-cols-2 gap-6">
    {projects.map((p) => (
      <article id={`project-${p.slug}`} class="group border border-border rounded overflow-hidden bg-bg-elevated/40 hover:-translate-y-0.5 hover:border-phosphor transition">
        <a href={p.href} target="_blank" rel="noopener noreferrer" class="block">
          <img src={p.image} alt={p.title} loading="lazy" decoding="async" class="w-full aspect-video object-cover object-top opacity-90 group-hover:opacity-100 transition" />
        </a>
        <div class="p-4">
          <header class="flex items-baseline justify-between mb-1">
            <h3 class="font-mono phosphor text-base">{p.title}</h3>
            <span class="text-text-dim text-xs">{p.domain}</span>
          </header>
          <p class="text-text text-sm leading-snug" data-desc-es>{p.description.es}</p>
          <p class="text-text text-sm leading-snug hidden" data-desc-en>{p.description.en}</p>
          <div class="mt-3 flex flex-wrap gap-1.5">
            {p.stack.map((s) => <StackPill name={s} />)}
          </div>
          <div class="mt-4 flex gap-3 font-mono text-xs">
            <a href={p.href} target="_blank" rel="noopener noreferrer" class="text-cyan hover:text-phosphor transition">preview ↗</a>
            {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" class="text-cyan hover:text-phosphor transition">code ↗</a>}
          </div>
        </div>
      </article>
    ))}
  </div>
</section>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/sections/Projects.astro
git commit -m "feat(sections): projects ls listing + cards"
```

---

### Task 5.3: Skills section

**Files:**
- Create: `src/components/sections/Skills.astro`

- [ ] **Step 1: Write the file**

```astro
---
import { skills } from "@/data/skills";
import { es } from "@/i18n/es";
const t = es;
const fillBar = (w: number, total = 22) => {
  const filled = Math.round(w * total);
  return "█".repeat(filled) + "░".repeat(total - filled);
};
---
<section id="skills" class="py-12 scroll-mt-20">
  <h2 class="font-mono text-xs phosphor-dim mb-6">
    <span class="phosphor">$</span> skills --top
  </h2>
  <div class="font-mono text-sm space-y-3">
    {skills.map((c) => (
      <div class="grid grid-cols-[170px_1fr_auto] gap-3 items-center">
        <span class="phosphor uppercase text-xs tracking-tight" data-label-es>{c.label.es}</span>
        <span class="phosphor-dim hidden sm:inline" data-bar style={`--w:${Math.round(c.weight * 100)}%`}>
          <span class="bar-fill inline-block">{fillBar(c.weight)}</span>
        </span>
        <span class="text-text-dim text-xs hidden md:inline">{c.items.slice(0, 4).join(" · ")}</span>
      </div>
    ))}
  </div>
  <p class="text-text-dim text-xs mt-4 font-mono"><span class="phosphor">›</span> <span data-i18n="skills.topHint">{t.skills.topHint}</span></p>

  <div id="skills-all" class="hidden mt-8">
    <h3 class="font-mono text-xs phosphor-dim mb-3"><span class="phosphor">$</span> skills --all</h3>
    <div class="space-y-4 font-mono text-xs">
      {skills.map((c) => (
        <div>
          <div class="phosphor uppercase mb-1">{c.label.es}</div>
          <div class="flex flex-wrap gap-1.5">
            {c.items.map((i) => <span class="border border-border rounded px-1.5 py-0.5 text-text-dim">{i}</span>)}
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

<style>
  .bar-fill { display: inline-block; clip-path: inset(0 100% 0 0); transition: clip-path 800ms ease-out; }
  .bar-fill.visible { clip-path: inset(0 0 0 0); }
  @media (prefers-reduced-motion: reduce) { .bar-fill { clip-path: inset(0 0 0 0); transition: none; } }
</style>

<script>
  const bars = document.querySelectorAll<HTMLElement>(".bar-fill");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), i * 80);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach((b) => io.observe(b));
</script>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/sections/Skills.astro
git commit -m "feat(sections): skills with animated bars and --all chip grid"
```

---

### Task 5.4: About section

**Files:**
- Create: `src/components/sections/About.astro`

- [ ] **Step 1: Write the file**

```astro
---
import { about } from "@/data/about";
import { es } from "@/i18n/es";
const t = es;
---
<section id="about" class="py-12 scroll-mt-20">
  <h2 class="font-mono text-xs phosphor-dim mb-6">
    <span class="phosphor">$</span> cat about.md
  </h2>
  <div class="grid md:grid-cols-[1fr_auto] gap-8 items-start">
    <pre class="font-mono text-sm leading-relaxed text-text whitespace-pre-wrap">
─── about.md ───────────────────────────────────────────────
  <span class="phosphor-dim" data-key>{t.about.nameKey}</span>        : {about.name}
  <span class="phosphor-dim" data-key>{t.about.locationKey}</span>    : {about.location}
  <span class="phosphor-dim" data-key>{t.about.pronounsKey}</span>    : {about.pronouns}
  <span class="phosphor-dim" data-key>{t.about.roleKey}</span>        : <span data-role-es>{about.role.es}</span><span data-role-en class="hidden">{about.role.en}</span>
  <span class="phosphor-dim" data-key>{t.about.formacionKey}</span>   : <span data-edu-es>{about.education.es}</span><span data-edu-en class="hidden">{about.education.en}</span>
  <span class="phosphor-dim" data-key>{t.about.awardsKey}</span>      : <span data-aw-es>· {about.awards[0].es}{"\n                · " + about.awards[1].es}</span><span data-aw-en class="hidden">· {about.awards[0].en}{"\n                · " + about.awards[1].en}</span>
  <span class="phosphor-dim" data-key>{t.about.certsKey}</span>: {about.certs.map((c) => `· ${c.name} (${c.issuer})`).join("\n                ")}
  <span class="phosphor-dim" data-key>{t.about.languagesKey}</span>   : {about.languages.map((l) => `${l.label.es} (${l.level.es})`).join(" · ")}
  <span class="phosphor-dim" data-key>{t.about.vibesKey}</span>       : <span data-vib-es>{about.vibes.es}</span><span data-vib-en class="hidden">{about.vibes.en}</span>
─────────────────────────────────────────────────────────────
    </pre>
    <figure class="shrink-0">
      <div class="relative border-2 border-phosphor p-1 max-w-[220px]">
        <div class="text-[10px] font-mono text-text-dim mb-1">// ID-2026-05-28</div>
        <img src={about.photo} alt={about.name} width="220" height="220" class="w-full aspect-square object-cover" loading="lazy" decoding="async" />
      </div>
      <figcaption class="font-mono text-xs text-text-dim mt-2 max-w-[220px]">
        <span class="phosphor">›</span> <span data-i18n="about.photoCaption">{t.about.photoCaption}</span>
      </figcaption>
    </figure>
  </div>
</section>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/sections/About.astro
git commit -m "feat(sections): about block with ID-card photo"
```

---

### Task 5.5: Contact section

**Files:**
- Create: `src/components/sections/Contact.astro`

- [ ] **Step 1: Write the file**

```astro
---
import { about } from "@/data/about";
import { es } from "@/i18n/es";
const t = es;
---
<section id="contact" class="py-12 scroll-mt-20">
  <h2 class="font-mono text-xs phosphor-dim mb-6">
    <span class="phosphor">$</span> contact
  </h2>
  <ul class="font-mono text-sm space-y-2">
    <li><span class="phosphor">&gt;</span> <span class="phosphor-dim">preferred</span>  : email</li>
    <li>
      <span class="phosphor">&gt;</span> <span class="phosphor-dim">email     </span>  : <span id="email-text">{about.email}</span>
      <button data-copy={about.email} class="ml-2 text-cyan hover:text-phosphor underline-offset-2 hover:underline">[<span data-i18n="contact.copy">{t.contact.copy}</span>]</button>
    </li>
    <li>
      <span class="phosphor">&gt;</span> <span class="phosphor-dim">linkedin  </span>  : in/chrisgoac
      <a href={about.linkedin} target="_blank" rel="noopener noreferrer" class="ml-2 text-cyan hover:text-phosphor">[open ↗]</a>
    </li>
    <li>
      <span class="phosphor">&gt;</span> <span class="phosphor-dim">github    </span>  : github.com/chrisgoac
      <a href={about.github} target="_blank" rel="noopener noreferrer" class="ml-2 text-cyan hover:text-phosphor">[open ↗]</a>
    </li>
    <li><span class="phosphor">&gt;</span> <span class="phosphor-dim">schedule  </span>  : <span data-i18n="contact.schedule">{t.contact.schedule}</span></li>
  </ul>
</section>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/sections/Contact.astro
git commit -m "feat(sections): contact with copy and open actions"
```

---

## Phase 6 — Host wiring

### Task 6.1: Command palette component

**Files:**
- Create: `src/components/terminal/CommandPalette.astro`

- [ ] **Step 1: Write the file**

```astro
---
---
<dialog id="palette" class="backdrop:bg-bg/80 backdrop:backdrop-blur-sm bg-transparent p-0 m-0 w-full max-w-lg fixed inset-0 mx-auto top-[20%] open:flex open:flex-col rounded">
  <div class="bg-bg-elevated border border-phosphor rounded font-mono text-sm overflow-hidden">
    <div class="px-3 py-2 border-b border-border">
      <input id="palette-input" type="text" class="w-full bg-transparent outline-none text-text" placeholder="run a command…" autocomplete="off" />
    </div>
    <ul id="palette-list" class="max-h-72 overflow-auto"></ul>
  </div>
</dialog>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/terminal/CommandPalette.astro
git commit -m "feat(terminal): command palette dialog scaffold"
```

---

### Task 6.2: Host script — engine boot, dispatcher, listeners

**Files:**
- Create: `src/scripts/host.ts`

- [ ] **Step 1: Write the file**

```ts
import { History } from "./history";
import { complete } from "./autocomplete";
import { runCommand, listVerbs } from "./commands";
import { initLang, setLang, getLang, onLangChange } from "./i18n";
import { initTheme, setTheme } from "./theme";
import { projects } from "@/data/projects";
import { es } from "@/i18n/es";
import { en } from "@/i18n/en";
import type { CommandResult, Line, Action, SectionId } from "./commands.types";
import type { Dict, Lang } from "@/i18n/types";

const dict: Record<Lang, Dict> = { es, en };

function $(sel: string) { return document.querySelector(sel) as HTMLElement | null; }

function applyTranslations(lang: Lang) {
  const d = dict[lang];
  document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n!;
    const v = key.split(".").reduce<unknown>((acc, k) => (acc as Record<string, unknown>)?.[k], d as unknown);
    if (typeof v === "string") el.textContent = v;
  });
  document.querySelectorAll<HTMLElement>("[data-bullet-es], [data-desc-es], [data-role-es], [data-edu-es], [data-aw-es], [data-vib-es]").forEach((el) => {
    el.classList.toggle("hidden", lang !== "es");
  });
  document.querySelectorAll<HTMLElement>("[data-bullet-en], [data-desc-en], [data-role-en], [data-edu-en], [data-aw-en], [data-vib-en]").forEach((el) => {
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
  out.scrollIntoView({ behavior: "smooth", block: "end" });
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
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function runMatrix() {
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
  const dismiss = () => {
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
  setTimeout(dismiss, 1800);
}

async function dispatch(actions: Action[]) {
  for (const a of actions) {
    if (a.type === "scroll") scrollTo(a.target);
    if (a.type === "clear")  clearOutput();
    if (a.type === "open-url") window.open(a.url, "_blank", "noopener");
    if (a.type === "set-lang") { setLang(a.lang); }
    if (a.type === "set-theme") { setTheme(a.theme); }
    if (a.type === "copy") {
      try { await navigator.clipboard.writeText(a.text); window.showToast?.(dict[getLang()].contact.copied); } catch {}
    }
    if (a.type === "render") {
      if (a.component === "skills-all") document.getElementById("skills-all")?.classList.remove("hidden");
      if (a.component === "matrix") runMatrix();
      if (a.component === "panic")  runPanic();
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
  const render = () => {
    const q = input.value.trim().toLowerCase();
    const items = listVerbs().filter((v) => v.includes(q));
    list.innerHTML = items.map((v) => `<li><button class="w-full text-left px-3 py-1.5 hover:bg-bg/60 text-cyan font-mono">${v}</button></li>`).join("");
    list.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { dlg.close(); run(b.textContent!); }));
  };
  input.value = ""; render();
  input.oninput = render;
  input.focus();
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }, { once: true });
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
```

- [ ] **Step 2: Commit**

```bash
git add src/scripts/host.ts
git commit -m "feat(host): boot engine, dispatch actions, wire DOM listeners"
```

---

### Task 6.3: `index.astro` page assembly

**Files:**
- Modify: `src/pages/index.astro` (replace temporary content)

- [ ] **Step 1: Replace the file with**

```astro
---
import Layout from "@/layouts/Layout.astro";
import Hero from "@/components/sections/Hero.astro";
import Experience from "@/components/sections/Experience.astro";
import Projects from "@/components/sections/Projects.astro";
import Skills from "@/components/sections/Skills.astro";
import About from "@/components/sections/About.astro";
import Contact from "@/components/sections/Contact.astro";
import Toast from "@/components/primitives/Toast.astro";
import CommandPalette from "@/components/terminal/CommandPalette.astro";
import { es } from "@/i18n/es";
const t = es;
---
<Layout title={t.meta.title} description={t.meta.description}>
  <Hero />
  <Experience />
  <Projects />
  <Skills />
  <About />
  <Contact />
  <CommandPalette />
  <Toast />
</Layout>

<script>
  import { bootHost } from "@/scripts/host";
  bootHost();
</script>
```

- [ ] **Step 2: Build to confirm everything compiles**

Run: `pnpm build`
Expected: build succeeds without `astro check` errors.

- [ ] **Step 3: Commit**

```bash
git add src/pages/index.astro
git commit -m "feat(page): assemble terminal portfolio sections"
```

---

## Phase 7 — Static OG image

### Task 7.1: Generate OG image

**Files:**
- Create: `scripts/gen-og.mjs`
- Create: `public/og.png` (output)
- Modify: `package.json` (script + devDep)

- [ ] **Step 1: Add sharp as devDep**

Run: `pnpm add -D sharp@^0.33.0`

- [ ] **Step 2: Add `og` script to `package.json`**

```json
"og": "node scripts/gen-og.mjs"
```

- [ ] **Step 3: Create `scripts/gen-og.mjs`**

```js
import sharp from "sharp";
import { writeFileSync } from "node:fs";

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0A0E0A"/>
  <g font-family="JetBrains Mono, monospace" fill="#5BFF6A">
    <text x="60" y="120" font-size="24" fill="#3DAA47">chrisgoac@portfolio: ~</text>
    <text x="60" y="220" font-size="64" font-weight="700">chrisgoac.dev</text>
    <text x="60" y="290" font-size="28" fill="#C7D0C8">&gt; Fullstack developer. Backend &amp; bioinformatics.</text>
    <text x="60" y="330" font-size="28" fill="#C7D0C8">&gt; Building at Fagron Genomics, from Barcelona.</text>
    <text x="60" y="460" font-size="22" fill="#5BD6FF">help · experience · projects · skills · about · contact</text>
    <text x="60" y="560" font-size="20" fill="#3DAA47">chrisgoac@portfolio:~$ <tspan fill="#5BFF6A">_</tspan></text>
  </g>
</svg>`;

const png = await sharp(Buffer.from(svg)).png().toBuffer();
writeFileSync("public/og.png", png);
console.log("wrote public/og.png");
```

- [ ] **Step 4: Generate**

Run: `pnpm og`
Expected: prints "wrote public/og.png".

- [ ] **Step 5: Verify file**

Run: `ls -lh public/og.png`
Expected: ~30-100 KB.

- [ ] **Step 6: Commit**

```bash
git add scripts/gen-og.mjs public/og.png package.json pnpm-lock.yaml
git commit -m "feat: add OG image generation and committed asset"
```

---

## Phase 8 — Polish and verification

### Task 8.1: README rewrite

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Replace with**

```markdown
# chrisgoac.dev

Terminal portfolio. Astro + Tailwind + a tiny pure-TS terminal engine.

## Commands

- `pnpm dev` — start dev server
- `pnpm build` — production build
- `pnpm test` — run engine tests
- `pnpm og` — regenerate public/og.png

## Design / spec

See `docs/superpowers/specs/2026-05-28-terminal-portfolio-design.md`.
```

- [ ] **Step 2: Commit**

```bash
git add README.md
git commit -m "docs: rewrite README for terminal portfolio"
```

---

### Task 8.2: Astro check passes

- [ ] **Step 1: Run**

Run: `pnpm astro check`
Expected: 0 errors. If errors arise, fix the offending file (most likely a missing `@/...` import alias config — see next task).

- [ ] **Step 2: If alias errors, add to `tsconfig.json`**

Replace `tsconfig.json` with:
```json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": { "@/*": ["src/*"] }
  }
}
```

Re-run `pnpm astro check`. Expected: 0 errors.

- [ ] **Step 3: Commit (only if tsconfig changed)**

```bash
git add tsconfig.json
git commit -m "chore(ts): add @/* path alias for src"
```

---

### Task 8.3: Vitest all green

- [ ] **Step 1: Run**

Run: `pnpm test`
Expected: all suites pass (parser, history, autocomplete, commands, i18n, theme).

- [ ] **Step 2: If any fail, fix and re-run before continuing.**

---

### Task 8.4: Manual smoke test on dev server

- [ ] **Step 1: Start dev**

Run: `pnpm dev`

- [ ] **Step 2: Open http://localhost:4321 and verify each item**

Verification checklist (test each, edit code if any fail):

- Boot lines flash for ~600ms then disappear; ASCII logo visible.
- Cursor block is blinking in the prompt.
- Type `help` and press Enter → grouped help text renders.
- Type `experience` → page scrolls to Experience section.
- Type `projects` → page scrolls to Projects.
- Type `skills` → scroll + bars are animated.
- Type `skills --all` → the all-chips block appears under bars.
- Type `about` → scroll to About.
- Type `contact` → scroll to Contact; click `[copy]` → toast shows.
- Type `open github` → new tab opens to github.com/chrisgoac.
- Type `theme` → palette cycles to amber, then ice, then phosphor.
- Type `lang en` → topbar/buttons and section content flip to English; `lang es` flips back.
- Type `matrix` → matrix overlay shows for 5s, dismissable on click.
- Type `sudo anything` → `permission denied: nice try.`
- Type `vim` → editor wars line in amber.
- Type `rm -rf /` → red panic screen, dismissable, leaves `just kidding 🤘` in output.
- Type `flibble` → command not found line in red.
- Press ↑ after sending a command → recalled.
- Type `hel` then Tab → autocompletes to `help`.
- Press ⌘K (or Ctrl+K) → palette modal opens; type `sk`, Enter on `skills` → scrolls.
- Click chip "experience" in hero → scrolls.
- Tab key reaches the skip link (visible focus phosphor).
- Resize to 375px wide → ASCII becomes small logo; prompt still usable; experience stacks vertically.
- Reduced motion (DevTools → Rendering → Emulate `prefers-reduced-motion`) → no boot animation, no bar animation, no cursor blink animation.

- [ ] **Step 3: Fix any item that fails, then commit fixes**

```bash
git add <files>
git commit -m "fix: smoke-test corrections"
```

---

### Task 8.5: Lighthouse on production build

- [ ] **Step 1: Build and preview**

Run: `pnpm build && pnpm preview`

- [ ] **Step 2: Open preview URL, run Lighthouse (DevTools → Lighthouse → Performance, Accessibility, Best Practices, SEO) on desktop**

Expected target: 100/100/100/100. Acceptable deviation: ≥95 on Performance after font swap shift.

- [ ] **Step 3: If accessibility <100, inspect the violations and fix (most likely candidates: missing alt text, low contrast on `phosphor-dim` for body text — only use it on labels)**

- [ ] **Step 4: Commit fixes if any**

```bash
git add <files>
git commit -m "perf/a11y: lighthouse pass corrections"
```

---

### Task 8.6: Final cleanup commit

- [ ] **Step 1: Verify clean tree**

Run: `git status`
Expected: clean.

- [ ] **Step 2: Tag the release locally**

Run: `git tag v2.0.0`

- [ ] **Step 3: Push branch + tag (only when ready to publish)**

Run: `git push && git push --tags` (skip if user wants to review first)

---

## Self-review notes

**Spec coverage (against `docs/superpowers/specs/2026-05-28-terminal-portfolio-design.md`):**

| Spec section | Implemented in |
|---|---|
| §4 Identity (tokens, font, effects) | 0.3, 0.4, 0.5, 3.2 |
| §5 IA | 6.3 |
| §6 Hero + boot + prompt | 4.1, 4.2, 4.3, 4.5 |
| §7.1 Experience | 5.1 |
| §7.2 Projects | 5.2 |
| §7.3 Skills | 5.3 |
| §7.4 About | 5.4 |
| §7.5 Contact | 5.5 |
| §8 Commands | 2.5, 6.2 |
| §9 Topbar + palette | 3.3, 6.1, 6.2 |
| §10 Themes | 2.7, 6.2 |
| §11 i18n | 1.5, 2.6, 6.2 |
| §12 Animation rules + reduced motion | 0.4, 5.3, 4.2, 4.3 |
| §13 Responsive | 4.1, 5.1, 5.4 + smoke-test §8.4 |
| §14 Perf (≤8 KB engine, no deps, font preload) | engine modules pure TS no deps; preload in 3.1 |
| §15 A11y (skip link, aria-live, focus, AAA) | 0.4, 3.1, 4.5, 5.x, 8.4 |
| §16 File structure | matches phase output |
| §17 SEO + OG | 3.1, 7.1 |
| §18 Out of scope | respected |
| §19 Success criteria | validated in 8.4, 8.5 |

**Placeholder scan:** none — every code step has the actual code.

**Type consistency:** `CommandResult`, `Action`, `Line`, `SectionId`, `Theme`, `Lang` all defined in `commands.types.ts` (Task 2.4) and reused identically in `commands.ts` (2.5), `host.ts` (6.2). i18n `Dict` defined in `i18n/types.ts` (1.5) and reused in dictionaries and host. `History` API (`push`, `prev`, `next`, `all`, `resetCursor`) is identical between test (2.2) and consumer (6.2).
