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
