export type SkillCategoryId =
  | "languages" | "frameworks" | "databases" | "cloud" | "systems" | "bio";

export type SkillCategory = {
  id: SkillCategoryId;
  label: { es: string; en: string };
  weight: number;            // 0..1, perceived strength for the bar
  items: string[];           // displayed chips
};

export const skills: SkillCategory[] = [
  { id: "languages",  label: { es: "lenguajes",        en: "languages"   }, weight: 0.85,
    items: ["python", "typescript", "javascript", "php", "sql", "pl/sql", "html", "css", "xml"] },
  { id: "frameworks", label: { es: "frameworks",       en: "frameworks"  }, weight: 0.72,
    items: ["flask", "react", "laravel", "astro"] },
  { id: "databases",  label: { es: "bases de datos",   en: "databases"   }, weight: 0.65,
    items: ["postgresql", "mongodb", "sqlite", "mariadb"] },
  { id: "cloud",      label: { es: "cloud & devops",   en: "cloud & devops" }, weight: 0.55,
    items: ["azure", "aws", "aws iot", "cloudflare", "docker", "git"] },
  { id: "systems",    label: { es: "sistemas",         en: "systems"     }, weight: 0.78,
    items: ["linux", "bash", "vcenter", "zabbix", "windows"] },
  { id: "bio",        label: { es: "bioinformática / data", en: "bioinformatics / data" }, weight: 0.45,
    items: ["blast", "pandas", "plotly", "pytest", "genomic data"] },
];
