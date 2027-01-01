type T = { es: string; en: string };

export type Product = {
  slug: string;
  name: string;
  href: string;
  domain: string;
  image: string;
  band: string;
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
    band: "#0e5e58",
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
      es: "Más de 4.000 commits. Calendario con Google Calendar, Meet y Zoom; cobros y bonos con Stripe; portal del alumno; página pública con reservas; bot de Telegram; API para móvil; y la infraestructura propia en un VPS de OVH detrás de CloudFront.",
      en: "Over 4,000 commits. Calendar synced with Google Calendar, Meet and Zoom; payments and lesson packs on Stripe; a student portal; a public booking page; a Telegram bot; a mobile API; and its own infrastructure on an OVH server behind CloudFront.",
    },
    stack: ["Next.js 16", "React 19", "TypeScript", "Prisma", "PostgreSQL 17", "Stripe", "pg-boss", "Docker", "OVH", "CloudFront"],
  },
  {
    slug: "gestademy",
    name: "Gestademy",
    href: "https://gestademy.com",
    domain: "gestademy.com",
    image: "/projects/gestademy.webp",
    band: "#1d3b9f",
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
  {
    slug: "xtrudecrafts",
    name: "XtrudeCrafts",
    href: "https://www.xtrudecrafts.com",
    domain: "xtrudecrafts.com",
    image: "/projects/xtrudecrafts.webp",
    band: "#b4430b",
    alt: {
      es: "Portada de XtrudeCrafts: impresión 3D con precio al instante y una caja para subir el archivo STL o 3MF.",
      en: "XtrudeCrafts homepage: 3D printing with instant pricing and a box to upload an STL or 3MF file.",
    },
    role: { es: "Fundador. La web, la tienda y el taller.", en: "Founder. The site, the shop and the workshop." },
    since: { es: "Desde noviembre de 2025", en: "Since November 2025" },
    pitch: {
      es: "Impresión 3D bajo pedido desde un taller en Barcelona. Subes tu STL o 3MF, ves el precio al momento y, si te encaja, lo pagas online. FDM, resina y SLS, desde una sola pieza.",
      en: "Made-to-order 3D printing from a workshop in Barcelona. Upload an STL or 3MF, see the price straight away and, if it works for you, pay online. FDM, resin and SLS, from a single part.",
    },
    built: {
      es: "El presupuestador que lee el modelo 3D en el navegador y calcula el precio, el pago con Stripe, el panel del taller para llevar los pedidos, los documentos en PDF y los correos al cliente.",
      en: "The quoting tool that reads the 3D model in the browser and works out the price, Stripe checkout, the workshop's order dashboard, PDF documents and customer emails.",
    },
    stack: ["Next.js", "Three.js", "Firebase", "Stripe", "S3", "Resend", "OVH"],
  },  {
    slug: "colibrishare",
    name: "ColibriShare",
    href: "https://colibrishare.com",
    domain: "colibrishare.com",
    image: "/projects/colibrishare.webp",
    band: "#0f2a24",
    alt: {
      es: "Portada de ColibriShare: un círculo para soltar archivos o una carpeta y enviarlos directamente, cifrados de extremo a extremo.",
      en: "ColibriShare homepage: a circle to drop files or a folder and send them directly, end-to-end encrypted.",
    },
    role: { es: "Fundador. Lo diseño, lo programo y lo opero.", en: "Founder. I design, build and run it." },
    since: { es: "Desde diciembre de 2026", en: "Since December 2026" },
    pitch: {
      es: "Pasa archivos de un dispositivo a otro sin subirlos a ningún sitio y sin crear cuenta. Eliges los archivos, compartes el enlace o el QR, y viajan directos de tu dispositivo al suyo, cifrados. Funciona en el navegador y en una app para Linux, con Windows y Android en camino.",
      en: "Send files from one device to another without uploading them anywhere and without an account. Pick the files, share the link or QR code, and they travel straight from your device to theirs, encrypted. It works in the browser and in a Linux app, with Windows and Android on the way.",
    },
    built: {
      es: "El motor de transferencia en el navegador sobre canales de datos WebRTC, el servidor de señalización que empareja a los dos lados sin ver nunca los archivos, el relevo TURN de Cloudflare cuando no hay conexión directa, y la web en 14 idiomas. También la app, con un motor propio en Rust sobre QUIC que retoma los envíos cortados y encuentra los dispositivos de la misma red sin internet.",
      en: "The in-browser transfer engine over WebRTC data channels, the signalling server that pairs both sides without ever seeing the files, Cloudflare TURN relay when there's no direct path, and the site in 14 languages. Also the app, with its own Rust engine over QUIC that resumes interrupted transfers and finds devices on the same network without internet.",
    },
    stack: ["Astro", "TypeScript", "WebRTC", "Rust", "Tauri", "QUIC", "WebSocket", "Node.js", "Cloudflare TURN", "Playwright", "OVH"],
  },
];
