export const about = {
  name: "Christian González Acosta",
  handle: "chrisgoac",
  location: "L'Hospitalet de Llobregat, Catalunya",
  pronouns: "he/him",
  role: { es: "Desarrollador en Fagron Genomics", en: "Developer at Fagron Genomics" },
  // ponytail: DAW years inferred from the BSC internship (2024); confirm
  education: [
    {
      from: 2022, to: 2024, school: "INS Provençana",
      title: { es: "Desarrollo de Aplicaciones Web + Bioinformática", en: "Web Application Development + Bioinformatics" },
      note: { es: "Diploma a la mejor trayectoria del ciclo (DAWBio). Prácticas en el Barcelona Supercomputing Center.",
              en: "Award for the best record of the programme (DAWBio). Internship at the Barcelona Supercomputing Center." },
    },
    {
      from: 2020, to: 2022, school: "INS Provençana",
      title: { es: "Sistemas Microinformáticos y Redes", en: "Microcomputer Systems and Networks" },
      note: { es: "Mejor expediente en primero (2021) y en segundo (2022).",
              en: "Top academic record in the first (2021) and second (2022) year." },
    },
  ],
  certs: [
    { name: { es: "Programación en Python", en: "Python programming" }, issuer: "Udemy", year: 2022 },
    { name: { es: "Bash scripting y automatización", en: "Bash scripting and automation" }, issuer: "OpenWebinars", year: 2022 },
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
