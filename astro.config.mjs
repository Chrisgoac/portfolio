import { defineConfig } from "astro/config";
import robotsTxt from "astro-robots-txt";

export default defineConfig({
  site: "https://chrisgoac.dev/",
  integrations: [robotsTxt({ sitemap: false })],
});
