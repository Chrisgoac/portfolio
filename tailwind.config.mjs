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
