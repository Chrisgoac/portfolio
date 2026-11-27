# chrisgoac.dev

Personal site. Astro, plain CSS, Funnel Display and Funnel Sans. Spanish at `/`, English at `/en/`.

- `pnpm dev`: dev server
- `pnpm build`: type check and build
- `pnpm og`: regenerate `public/og.png`

Content lives in `src/data/` (products, projects, experience, skills) and the UI strings in `src/i18n.ts`.
The activity chart reads `src/data/commits.json`, a snapshot made with `node scripts/commits.mjs` (the product repos are private).
