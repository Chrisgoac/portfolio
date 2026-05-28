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
