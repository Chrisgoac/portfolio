export type Experience = {
  slug: string;
  startYear: number;
  startMonth: number;
  endYear?: number;
  endMonth?: number;
  ongoing?: boolean;
  title: { es: string; en: string };
  company: string;
  location: string;
  employment: { es: string; en: string };
  bullets: { es: string; en: string }[];
};

export const experience: Experience[] = [
  {
    slug: "colibrishare-2026",
    startYear: 2026, startMonth: 12, ongoing: true,
    title: { es: "Fundador", en: "Founder" },
    company: "ColibriShare",
    location: "Barcelona",
    employment: { es: "Proyecto propio", en: "Own company" },
    bullets: [
      { es: "Envío de archivos de un dispositivo a otro, desde el navegador o la app, sin subirlos a ningún servidor y sin cuenta.",
        en: "Device-to-device file sending, from the browser or the app, with no upload to any server and no account." },
    ],
  },
  {
    slug: "gestademy-2026",
    startYear: 2026, startMonth: 10, ongoing: true,
    title: { es: "Cofundador", en: "Co-founder" },
    company: "Gestademy",
    location: "Barcelona",
    employment: { es: "Proyecto propio", en: "Own company" },
    bullets: [
      { es: "Software de gestión para academias de refuerzo escolar e idiomas.",
        en: "Management software for tutoring and language academies." },
    ],
  },
  {
    slug: "doyclase-2026",
    startYear: 2026, startMonth: 4, ongoing: true,
    title: { es: "Fundador", en: "Founder" },
    company: "DoyClase",
    location: "Barcelona",
    employment: { es: "Proyecto propio", en: "Own company" },
    bullets: [
      { es: "La app para profesores particulares: producto, código e infraestructura.",
        en: "The app for private tutors: product, code and infrastructure." },
    ],
  },
  {
    slug: "xtrudecrafts-2025",
    startYear: 2025, startMonth: 11, ongoing: true,
    title: { es: "Fundador", en: "Founder" },
    company: "XtrudeCrafts",
    location: "Barcelona",
    employment: { es: "Proyecto propio", en: "Own company" },
    bullets: [
      { es: "Impresión 3D bajo pedido con presupuesto al instante a partir del archivo.",
        en: "Made-to-order 3D printing with instant quotes from the uploaded file." },
    ],
  },
  {
    slug: "fagron-2026",
    startYear: 2026, startMonth: 1, ongoing: true,
    title: { es: "PHP Developer", en: "PHP Developer" },
    company: "Fagron Genomics",
    location: "Terrassa, Híbrido",
    employment: { es: "Jornada completa", en: "Full-time" },
    bullets: [
      { es: "Desarrollo backend en PHP para plataformas de genética clínica.",
        en: "Backend PHP development for clinical genetics platforms." },
    ],
  },
  {
    slug: "bsc-2025",
    startYear: 2025, startMonth: 4, endYear: 2026, endMonth: 1,
    title: { es: "Fullstack Developer", en: "Fullstack Developer" },
    company: "Barcelona Supercomputing Center",
    location: "Barcelona",
    employment: { es: "Jornada completa", en: "Full-time" },
    bullets: [
      { es: "Continué el desarrollo de herramientas para datos genómicos sobre Flask + React.",
        en: "Continued building genomic-data tools on Flask + React." },
    ],
  },
  {
    slug: "godo-2022",
    startYear: 2022, startMonth: 3, endYear: 2025, endMonth: 4,
    title: { es: "Systems Operator", en: "Systems Operator" },
    company: "Grupo Godó de Comunicación",
    location: "Barcelona",
    employment: { es: "Jornada completa", en: "Full-time" },
    bullets: [
      { es: "Gestión de incidencias críticas y de respuesta inmediata en aplicaciones corporativas.",
        en: "Handled critical and immediate-response incidents on corporate apps." },
      { es: "Deploys de aplicaciones corporativas y administración de Linux y Windows.",
        en: "Deployed corporate apps and administered Linux and Windows." },
      { es: "Gestión de máquinas virtuales con vCenter y monitorización con Zabbix.",
        en: "Managed VMs via vCenter and monitored infrastructure with Zabbix." },
    ],
  },
  {
    slug: "bsc-2024",
    startYear: 2024, startMonth: 1, endYear: 2024, endMonth: 6,
    title: { es: "Fullstack Developer", en: "Fullstack Developer" },
    company: "Barcelona Supercomputing Center",
    location: "Barcelona, Híbrido",
    employment: { es: "Prácticas", en: "Internship" },
    bullets: [
      { es: "Diseñé y desarrollé YieldDB, una aplicación para introducción y verificación masiva de datos genómicos.",
        en: "Designed and built YieldDB, an app for bulk genomic-data entry and validation." },
      { es: "Backend en Python/Flask con API para la gestión eficiente de los datos.",
        en: "Backend in Python/Flask with an API for efficient data management." },
      { es: "Frontend en React, interfaz adaptable para grandes volúmenes de datos.",
        en: "Frontend in React, adaptive UI for large data volumes." },
    ],
  },
  {
    slug: "deltion-2022",
    startYear: 2022, startMonth: 5, endYear: 2022, endMonth: 6,
    title: { es: "Helpdesk Technician", en: "Helpdesk Technician" },
    company: "Deltion College",
    location: "Zwolle, Países Bajos",
    employment: { es: "Jornada completa", en: "Full-time" },
    bullets: [
      { es: "Atención directa a usuario para incidencias técnicas.",
        en: "Direct end-user support for technical incidents." },
      { es: "Montaje y reparación de equipos.",
        en: "Hardware assembly and repair." },
    ],
  },
  {
    slug: "diagonal-2022",
    startYear: 2022, startMonth: 2, endYear: 2022, endMonth: 3,
    title: { es: "Microcomputer Technician", en: "Microcomputer Technician" },
    company: "Diagonal Informática",
    location: "Barcelona",
    employment: { es: "Jornada parcial", en: "Part-time" },
    bullets: [
      { es: "Mantenimiento informático y sitios WordPress.",
        en: "IT maintenance and WordPress sites." },
    ],
  },
  {
    slug: "solid-2021",
    startYear: 2021, startMonth: 9, endYear: 2022, endMonth: 1,
    title: { es: "Microcomputer Technician", en: "Microcomputer Technician" },
    company: "Solid Solucions Informàtiques",
    location: "Barcelona",
    employment: { es: "Prácticas", en: "Internship" },
    bullets: [
      { es: "Resolución de incidencias y soporte técnico.",
        en: "Incident resolution and technical support." },
    ],
  },
];
