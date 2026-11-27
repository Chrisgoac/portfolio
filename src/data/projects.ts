type T = { es: string; en: string };

export type Product = {
  slug: string;
  name: string;
  href: string;
  domain: string;
  image: string;
  alt: T;
  role: T;
  since: T;
  pitch: T;
  built: T;
  stack: string[];
};

export const products: Product[] = [
  {
    slug: "doyclase",
    name: "DoyClase",
    href: "https://doyclase.com",
    domain: "doyclase.com",
    image: "/projects/doyclase.webp",
    alt: {
      es: "Portada de DoyClase con el panel de inicio de un profesor: clases de hoy, cobros pendientes y avisos enviados a las familias.",
      en: "DoyClase homepage showing a tutor's dashboard: today's lessons, pending payments and notices sent to families.",
    },
    role: { es: "Fundador. Lo diseño, lo programo y lo opero.", en: "Founder. I design, build and run it." },
    since: { es: "Desde abril de 2026", en: "Since April 2026" },
    pitch: {
      es: "La app para profesores particulares. Agenda, alumnos, bonos y cobros en un solo sitio. Cuando mueves una clase avisa a la familia, recuerda las clases por WhatsApp y lleva las cuentas mientras tú das clase.",
      en: "The app for private tutors. Schedule, students, lesson packs and payments in one place. When you move a lesson it tells the family, it sends reminders over WhatsApp and keeps the books while you teach.",
    },
    built: {
      es: "Más de 3.800 commits. Calendario con Google Calendar, Meet y Zoom; cobros y bonos con Stripe; portal del alumno; página pública con reservas; bot de Telegram; API para móvil; y la infraestructura propia en un VPS de OVH detrás de CloudFront.",
      en: "Over 3,800 commits. Calendar synced with Google Calendar, Meet and Zoom; payments and lesson packs on Stripe; a student portal; a public booking page; a Telegram bot; a mobile API; and its own infrastructure on an OVH server behind CloudFront.",
    },
    stack: ["Next.js 16", "React 19", "TypeScript", "Prisma", "PostgreSQL 17", "Stripe", "pg-boss", "Docker", "OVH", "CloudFront"],
  },
  {
    slug: "gestademy",
    name: "Gestademy",
    href: "https://gestademy.com",
    domain: "gestademy.com",
    image: "/projects/gestademy.webp",
    alt: {
      es: "Pantalla «Hoy en el centro» de Gestademy: faltas del día con el correo a la familia ya preparado, justificadas y avisos para coordinación.",
      en: "Gestademy's “Today at the centre” screen: the day's absences with the email to the family already drafted, excused absences and notes for coordination.",
    },
    role: { es: "Cofundador y desarrollador.", en: "Co-founder and developer." },
    since: { es: "Desde octubre de 2026", en: "Since October 2026" },
    pitch: {
      es: "Gestión para academias de refuerzo escolar e idiomas. Cada persona ve su día: el docente pasa lista en segundos, coordinación sabe al momento quién falta y la familia recibe el correo antes de tener que llamar.",
      en: "Management software for tutoring and language academies. Everyone sees their own day: teachers take the register in seconds, coordination knows at once who is missing, and the family gets the email before they have to call.",
    },
    built: {
      es: "Cada academia aislada con Row Level Security en PostgreSQL, impuesto en la base de datos y no solo en la pantalla. Portal de familias, correos programados, suscripciones con Stripe y acceso de plataforma con doble factor.",
      en: "Every academy isolated with PostgreSQL Row Level Security, enforced in the database and not just the UI. A family portal, scheduled emails, Stripe subscriptions and two-factor access for the platform side.",
    },
    stack: ["Next.js 15", "PostgreSQL 17", "Drizzle", "Row Level Security", "Stripe", "Playwright", "Railway"],
  },
];

export type Project = {
  slug: string;
  title: string;
  year: number;
  href: string;
  repo?: string;
  domain: string;
  description: T;
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: "yielddb",
    title: "YieldDB",
    year: 2024,
    href: "https://yielddb.bsc.es/",
    domain: "yielddb.bsc.es",
    description: {
      es: "Base de datos colaborativa de experimentos de expresión de proteínas en el Barcelona Supercomputing Center. Faltan datos curados para entrenar buenas herramientas predictivas, y esto los reúne.",
      en: "A collaborative database of protein-expression experiments at the Barcelona Supercomputing Center. Predictive tools lack curated data to learn from, and this collects it.",
    },
    stack: ["React", "Flask", "SQLite", "Tailwind"],
  },
  {
    slug: "biocloudlabs",
    title: "BioCloudLabs",
    year: 2024,
    href: "https://biocloudlabs.es",
    repo: "https://github.com/BioCloudLabs/website",
    domain: "biocloudlabs.es",
    description: {
      es: "Despliega herramientas ómicas en la nube y cobra por uso, empezando por BLAST, para quien necesita un análisis masivo puntual sin montar un clúster.",
      en: "Deploys omics tools to the cloud on a pay-per-use basis, starting with BLAST, for anyone who needs one large analysis without setting up a cluster.",
    },
    stack: ["React", "Flask", "Azure", "PostgreSQL", "Docker"],
  },
];
