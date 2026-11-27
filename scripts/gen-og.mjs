// Renders src/pages/og.astro into public/og.png with the local Chrome.
// Needs the site running: pnpm build && pnpm preview (port 4321 by default, or pass the URL).
import { execFileSync } from "node:child_process";

const url = process.argv[2] ?? "http://localhost:4321/og/";
execFileSync("google-chrome", ["--headless", "--disable-gpu", "--hide-scrollbars",
  "--force-device-scale-factor=1", "--window-size=1200,630", "--virtual-time-budget=3000",
  "--screenshot=public/og.png", url], { stdio: "inherit" });
console.log("wrote public/og.png");
