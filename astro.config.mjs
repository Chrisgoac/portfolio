import tailwind from "@astrojs/tailwind";
import { defineConfig } from 'astro/config';
import partytown from '@astrojs/partytown'

import robotsTxt from "astro-robots-txt"
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
	site: 'https://chrisgoac.dev/',
	integrations: [
		robotsTxt(),
		sitemap(),
		tailwind(),
			partytown({
				config: {
				forward: ["dataLayer.push"],
				},
			}),
	],
});
