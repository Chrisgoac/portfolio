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
