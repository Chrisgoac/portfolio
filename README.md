# chrisgoac.dev

Personal site. Astro, plain CSS, one font (Familjen Grotesk). Spanish at `/`, English at `/en/`.

- `pnpm dev`: dev server
- `pnpm build`: type check and build
- `pnpm og`: regenerate `public/og.png`

Content lives in `src/data/` (products, projects, experience, skills) and the UI strings in `src/i18n.ts`.
The chromatogram under the name is generated at build time in `src/components/Trace.astro`.
