# Terminal Portfolio — Design Spec

**Date:** 2026-05-28
**Owner:** Christian González Acosta
**Status:** Approved — ready for implementation plan
**Target site:** chrisgoac.dev

---

## 1. Goal

Replace the current portfolio with a portfolio that **is** a working terminal. The hero contains a real prompt with a command parser, history, autocomplete and an output buffer. All portfolio content (experience, projects, skills, about, contact) is reachable both by typing commands and by scrolling the page — the rendered sections double as command outputs.

The bar is "best portfolio in the world" — distinctive aesthetic, zero generic-AI vibes, production-grade polish.

## 2. Audience and outcome

- Recruiters and hiring managers (tech and bio/genomics roles)
- Fellow developers
- Outcome: visitor remembers the site, contacts via email or LinkedIn

## 3. Decisions locked in

| Topic | Decision |
|---|---|
| Aesthetic | Terminal / dev cyberpunk, phosphor-green |
| Stack | Astro 4 + Tailwind (keep) |
| Interactivity | Real playable terminal (not decorative) |
| Languages | Bilingual ES / EN with toggle, **default = `navigator.language` autodetect, fallback ES** |
| Boot sequence | Yes, ~600ms, skippable |
| Photo placement | About section, framed as ID card |
| Email | `contacto@chrisgoac.dev` |
| GitHub | `chrisgoac` |
| Languages spoken on profile | Español / Català nativos, English C1 |

## 4. Identity system

### 4.1 Typography
- Single typeface: **JetBrains Mono Variable** (weights 100–800), self-hosted as one `.woff2`.
- Tracking tightened on large display headings (`letter-spacing: -0.02em`).
- No serif, no sans. Mono everywhere — this is intentional discipline.

### 4.2 Color tokens
```css
--bg          : #0A0E0A;
--bg-elevated : #11161A;
--phosphor    : #5BFF6A;
--phosphor-dim: #3DAA47;
--amber       : #FFB347;
--cyan        : #5BD6FF;
--magenta     : #FF6BD6;
--text        : #C7D0C8;
--text-dim    : #7A857C;
--error       : #FF5B5B;
--border      : rgba(91, 255, 106, 0.15);
```
Contrast: phosphor on bg ≈ 14:1 → passes AAA.

### 4.3 Atmosphere effects
- Scanlines: 2px horizontal stripes, 6% opacity, fixed to viewport, `pointer-events: none`.
- Noise grain: inline SVG `<feTurbulence>` at 3% opacity over body.
- CRT glow: `text-shadow: 0 0 8px var(--phosphor)` applied only to ASCII logo and active prompt.
- Vignette: radial subtle dark at corners.
- Cursor block: `█` blinking at 1.06s `step-end`.

All effects respect `prefers-reduced-motion: reduce` (scanlines and noise stay, animations stop).

## 5. Information architecture

Single page (`/`). Top-to-bottom:

1. **Topbar** — sticky, mac dots + path + lang toggle + ⌘K + help.
2. **Hero** — boot sequence → ASCII logo → 2-line bio → command chips → live prompt.
3. **`$ experience`** — vertical timeline, expandable nodes.
4. **`$ projects`** — `ls` output then per-project cards.
5. **`$ skills`** — htop-style horizontal bars by category.
6. **`$ about`** — keyed metadata block + ID-card photo.
7. **`$ contact`** — contact lines with copy and open actions.
8. **Footer** — minimal: version, build year, `EOF`.

Each section has both a static rendered version (for scroll users and SEO) and a command that scrolls/highlights it.

## 6. Hero specification

Plain-text mockup:

```
┌─────────────────────────────────────────────────────────────────────┐
│ ● ● ●   chrisgoac@portfolio: ~                  [ES|EN]  [⌘K]  [?]  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│   ██████ ██   ██ ██████  ██  ███████  ██████  ████████  ██████      │
│  ██      ██   ██ ██   ██ ██ ██      ██    ██ ██    ██ ██           │
│  ██      ███████ ██████  ██  ██████ ██    ██ ██    ██ ██           │
│  ██      ██   ██ ██   ██ ██      ██ ██    ██ ██    ██ ██           │
│   ██████ ██   ██ ██   ██ ██ ███████  ██████  ████████  ██████      │
│                                                                     │
│   > Fullstack developer. Backend-leaning, bioinformatics-curious.   │
│   > Currently building things at Fagron Genomics in Barcelona.      │
│                                                                     │
│   ╭─ try a command ─────────────────────────────────────────────╮   │
│   │  help   whoami   experience   projects   skills             │   │
│   │  about  contact  open github  open linkedin  clear          │   │
│   ╰──────────────────────────────────────────────────────────────╯  │
│                                                                     │
│   Last login: <today>  ·  v2.0.0  ·  online ●                       │
│                                                                     │
│   chrisgoac@portfolio:~$ █                                          │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

### 6.1 Boot sequence
Plays on first load, total budget ≈ 600ms, skippable on any keypress / tap / click.

```
> booting…
> loading modules… [terminal] [i18n] [theme]
> ready.
```

Then ASCII logo reveals with a 3-frame CRT flicker (translate + opacity), and the prompt focuses.

Subsequent visits in same session skip the boot (stored in `sessionStorage`).

### 6.2 Prompt
- Real `<input type="text">`, monospace, no border, custom `█` cursor overlay.
- Autofocus on load (after boot finishes).
- Caret-only animation when focused; static `_` when blurred.
- Re-focuses when user clicks anywhere in the terminal area not interactive.
- Submit on Enter → command appears in output as `chrisgoac@portfolio:~$ <typed>` then rendered response below.
- ↑ / ↓: history navigation.
- Tab: autocomplete (prefix-match against command list, also `cat projects/<name>`).
- Ctrl+L: clear screen (same as `clear`).
- Ctrl+C: cancels current input, prints `^C` line.

## 7. Sections (output design)

### 7.1 `$ experience`
Vertical timeline. Each year is a `●` on a vertical line; clicking or pressing → expands the node with bullets.

Data source: `src/data/experience.ts`. Order: newest first.

Records:
- 2026 — PHP Developer · Fagron Genomics · Terrassa · hybrid · ongoing
- 2025 — Fullstack Developer · Barcelona Supercomputing Center · Barcelona · 10 mo
- 2024 — Fullstack Developer (intern) · Barcelona Supercomputing Center · 6 mo · built YieldDB
- 2022 — Systems Operator · Grupo Godó · Barcelona · 3 yr 2 mo · Linux/Windows, vCenter, Zabbix
- 2022 — Helpdesk Technician · Deltion College · Zwolle, NL · 2 mo
- 2022 — Microcomputer Technician · Diagonal Informática · 2 mo
- 2021 — Microcomputer Technician (intern) · Solid Solucions · 5 mo

Expanded view shows the bullets from LinkedIn (verbatim, lightly tightened).

### 7.2 `$ projects`
First renders an `ls` listing, then each project as a card.

```
chrisgoac@portfolio:~$ ls projects/
total 2
drwxr-xr-x  yielddb/        2024  [live]   yielddb.bsc.es
drwxr-xr-x  biocloudlabs/   2024  [live]   biocloudlabs.es
```

Card includes preview image (existing `.webp`), description, stack chips, links (`preview ↗`, `code ↗`). Hover lifts card 2px and brightens border.

`cat projects/yielddb` jumps focus to that card and opens its expanded description.

### 7.3 `$ skills`
htop-style bars. Categories:

- LANGUAGES — Python, TypeScript, PHP, JavaScript, SQL, PL/SQL, HTML, CSS, XML
- FRAMEWORKS — Flask, React, Laravel, Astro
- DATABASES — PostgreSQL, MongoDB, SQLite, SQL/NoSQL
- CLOUD & DEVOPS — Azure, AWS, AWS IoT, Cloudflare, Docker, Git
- SYSTEMS — Linux, Bash, vCenter, Zabbix, Windows
- BIOINFORMATICS / DATA — BLAST, Pandas, Plotly, Pytest, genomic data

Bar widths are editorial (Christian sets perceived strength), not "years × 10". Animate width from 0 to target on viewport enter, ease-out 800ms, 80ms stagger.

`skills --all` expands every chip in a wrap layout.

### 7.4 `$ about` / `$ cat about.md`
Two-column on md+, stacked on small. Left: keyed metadata block.

```
─── about.md ───────────────────────────────────────────────
  name        : Christian González Acosta
  location    : L'Hospitalet de Llobregat, Catalunya
  pronouns    : he/him
  role        : Fullstack Developer @ Fagron Genomics
  formación   : DAW + Bioinformática · INS Provençana
  awards      : · Mejor expediente SMX-1 (2021)
                · Mejor expediente SMX-2 (2022)
  certs       : · Python (Udemy)
                · Bash scripting (OpenWebinars)
  languages   : español (nativo) · català (nativo) · english (C1)
  vibes       : backend, terminals, automation, biology
─────────────────────────────────────────────────────────────
```

Right: existing `christian.webp` framed as ID card with `// ID-2026-05-28` overline and doubled phosphor border. Caption: `> photo: latest known build`.

### 7.5 `$ contact`
```
> preferred  : email
> email      : contacto@chrisgoac.dev    [copy]
> linkedin   : in/chrisgoac              [open ↗]
> github     : github.com/chrisgoac      [open ↗]
> schedule   : type `meet` to open calendar (próximamente)
```

`[copy]` writes to clipboard and renders a transient toast: `> copied to clipboard ✓` (1.6s).

`hire` command → opens mailto with subject `Re: hiring you` pre-filled.

## 8. Commands

| Command | Effect |
|---|---|
| `help` | Lists all commands grouped by category |
| `whoami` | One-line bio |
| `experience` / `exp` | Scroll to + highlight Experience section |
| `projects` / `ls projects` | Scroll to + highlight Projects section |
| `cat projects/<slug>` | Scroll to project + open detail |
| `skills` | Scroll to Skills |
| `skills --all` | Expand all skill chips |
| `about` / `cat about.md` | Scroll to About |
| `contact` | Scroll to Contact |
| `open github` / `open linkedin` / `open cv` | `window.open` |
| `clear` / `cls` | Clears output buffer |
| `theme` | Cycle phosphor → amber → ice palettes |
| `lang es` / `lang en` | Switch language, persisted |
| `history` | List of past commands |
| `date` | Current date/time |
| `echo <text>` | Echoes |
| `sudo <anything>` | `> permission denied: nice try.` |
| `rm -rf /` | Fake kernel panic 1.2s → `> just kidding 🤘` |
| `vim` / `emacs` / `nano` | `> we don't fight that war here. press q to exit.` |
| `matrix` | 5-second matrix rain easter egg |
| `hire` | Pre-filled mailto |

Unknown command → `command not found: <x>. try 'help'.` printed in `--error`.

This is the only place an emoji is allowed: `🤘` in the `rm -rf /` joke.

## 9. Topbar and command palette

- Topbar is sticky, blurs on scroll (`backdrop-filter: blur(20px) saturate(140%)`).
- `[ES|EN]` toggle — also reachable via `lang`.
- `[⌘K]` opens a centered modal palette: fuzzy search over commands and section titles, arrow-key navigation, Enter executes.
- `[?]` triggers `help`.

The palette exists so non-keyboard users still get one-click access to everything.

## 10. Themes (`theme` command)

Three palettes, all monochrome on near-black:
- `phosphor` (default) — green `#5BFF6A`
- `amber` — IBM amber `#FFB347`
- `ice` — cool cyan `#A4E7FF`

Theme change swaps CSS variables and persists to `localStorage`. CRT glow color updates with the palette.

## 11. i18n

- `src/i18n/{es,en}.ts` — flat key-value dictionaries.
- `src/scripts/i18n.ts` exposes `t(key)` and `setLang(lang)`.
- Default detection on first visit: `navigator.language` startsWith `es` → ES, else → ES (fallback ES).
- Persist to `localStorage.lang`.
- Toggle in topbar + `lang` command.
- All visible strings are keyed; data records (job titles, project descriptions) keep ES + EN fields.

URLs do not change with language (single-page state).

## 12. Animation rules

- No animation library; CSS + Web Animations API only.
- Typewriter for boot lines and initial bio (60ms/char, cap at 1.2s total for boot).
- Staggered reveal of command chips and prompt (`animation-delay`).
- Skill bars: width transition on viewport enter.
- Hover: phosphor border brighten + 2px lift on project cards.
- `prefers-reduced-motion: reduce` → disable typewriter, glitch, boot, matrix; static reveal.
- Boot is skippable on any input.

## 13. Responsive

| Breakpoint | Notes |
|---|---|
| ≥1024 | Full ASCII art, wide spacing, two-column about |
| 640–1023 | Reduced ASCII art (small big-text), command chips wrap to two columns |
| <640 | ASCII art replaced by `chris.dev` heading, prompt still functional, experience stacks vertically without the `│` rail, about stacks |

Prompt input width adapts; mobile shows a "tap to type" hint until first focus, since iOS Safari doesn't autofocus inputs.

## 14. Performance budget

- Astro static site generation, no server runtime.
- One `<script type="module">` containing the terminal engine; target ≤ 8 KB minified, zero dependencies.
- Self-hosted JetBrains Mono Variable, one `.woff2`, `font-display: swap`, preloaded.
- Images already `.webp`, `loading="lazy"`, `decoding="async"`.
- Lighthouse target: 100 / 100 / 100 / 100 on production build.
- Total transferred on first load: target < 150 KB compressed.

## 15. Accessibility

- Skip-to-content link visible on first Tab.
- All interactions keyboard-native (it's a terminal).
- Focus styles: 2px phosphor outline on all focusables.
- Output container has `aria-live="polite"` so screen readers announce command responses.
- `motion off` command equivalent to `prefers-reduced-motion`.
- Contrast: AAA on every color pair used for text.
- Color is not the only signal — every cyan-highlighted command also has a `>` prefix; errors prefix `error:`.

## 16. File structure

```
src/
├── components/
│   ├── terminal/
│   │   ├── Terminal.astro
│   │   ├── Prompt.astro
│   │   ├── BootSequence.astro
│   │   ├── AsciiLogo.astro
│   │   └── CommandPalette.astro
│   ├── sections/
│   │   ├── Hero.astro
│   │   ├── Experience.astro
│   │   ├── Projects.astro
│   │   ├── Skills.astro
│   │   ├── About.astro
│   │   └── Contact.astro
│   ├── primitives/
│   │   ├── CommandChip.astro
│   │   ├── Toast.astro
│   │   └── StackPill.astro
│   ├── effects/
│   │   ├── Scanlines.astro
│   │   └── NoiseOverlay.astro
│   └── icons/                 (kept; reused in StackPill)
├── scripts/
│   ├── terminal.ts            (parser, history, autocomplete, output buffer)
│   ├── commands.ts            (command → handler table)
│   ├── i18n.ts
│   └── theme.ts
├── data/
│   ├── experience.ts          (single source of truth)
│   ├── projects.ts
│   ├── skills.ts
│   └── about.ts
├── i18n/
│   ├── es.ts
│   └── en.ts
├── styles/
│   └── globals.css            (tokens, scanlines, noise, CRT)
├── layouts/
│   └── Layout.astro           (clean; topbar + footer slot)
└── pages/
    └── index.astro
```

Old components to remove: `FirstAbout.astro`, the existing `AboutMe.astro`, `Header.astro`, `Footer.astro`, `Section.astro`, `Social.astro`, `LinkButton.astro`. Their replacements are in the structure above. `icons/*` and `christian.webp` are kept.

## 17. SEO and metadata

- `<title>` per language: ES `Christian González Acosta — Fullstack Developer` / EN equivalent.
- Open Graph: generate a static OG image (1200×630) showing the terminal hero rendered (committed as `public/og.png`).
- `meta description` per language.
- `robots.txt` (already exists), keep.
- `sitemap.xml` for `/`.

## 18. Out of scope (explicitly)

- Blog
- Multi-page routing
- Server actions / API routes
- Analytics replacement (keep current GTag setup, just relocate into new Layout)
- Light theme (project removed it; we're committed to dark CRT)

## 19. Success criteria

- A first-time visitor can find every piece of content within 10 seconds without typing a single command.
- A visitor who types `help` discovers the playable terminal and can navigate everything from the prompt.
- Lighthouse: 100 across the board on production build.
- The site feels unmistakably authored, not template-y. If a recruiter sees three other portfolios, they remember this one.

## 20. Open items to settle during planning

- Whether `theme` palette change persists into iframes/OG image (it does not — OG is static phosphor).
- Whether the "small big-text" ASCII for mid breakpoint is generated at build time or hand-tuned (preference: hand-tuned, only one variant).
