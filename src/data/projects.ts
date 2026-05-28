export type ProjectTag = "react" | "flask" | "sqlite" | "tailwind" | "azure" | "postgres" | "docker" | "blast";

export type Project = {
  slug: string;
  title: string;
  year: number;
  status: "live" | "archived";
  href: string;
  repo?: string;
  image: string;
  description: { es: string; en: string };
  stack: ProjectTag[];
  domain: string;
};

export const projects: Project[] = [
  {
    slug: "yielddb",
    title: "YieldDB",
    year: 2024,
    status: "live",
    href: "https://yielddb.bsc.es/",
    image: "/projects/yielddb.webp",
    domain: "yielddb.bsc.es",
    description: {
      es: "Plataforma colaborativa para compartir datos experimentales de expresión de proteínas: condiciones, métodos, resultados. Aborda la falta de bases de datos curadas que limita las herramientas predictivas basadas en IA.",
      en: "Collaborative platform for sharing protein-expression experimental data: conditions, methods, results. Tackles the gap in curated datasets that limits effective AI-powered predictive tools.",
    },
    stack: ["react", "flask", "sqlite", "tailwind"],
  },
  {
    slug: "biocloudlabs",
    title: "BioCloudLabs",
    year: 2024,
    status: "live",
    href: "https://biocloudlabs.es",
    repo: "https://github.com/BioCloudLabs/website",
    image: "/projects/biocloudlabs.webp",
    domain: "biocloudlabs.es",
    description: {
      es: "Despliegue automatizado en la nube de aplicaciones ómicas de pago por uso, empezando por BLAST, para análisis masivos puntuales con necesidades de alto rendimiento.",
      en: "Automated cloud deployment of pay-per-use omics applications, starting with BLAST, for massive point-in-time analyses with high-performance requirements.",
    },
    stack: ["react", "flask", "azure", "postgres", "docker", "tailwind"],
  },
];
