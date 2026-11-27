export type SkillGroup = { label: { es: string; en: string }; items: string[] };

export const skills: SkillGroup[] = [
  { label: { es: "Lenguajes", en: "Languages" }, items: ["TypeScript", "JavaScript", "Python", "PHP", "SQL", "PL/SQL"] },
  { label: { es: "Web", en: "Web" }, items: ["Next.js", "React", "Astro", "Flask", "Symfony", "Laravel"] },
  { label: { es: "Datos", en: "Data" }, items: ["PostgreSQL", "Prisma", "Drizzle", "MariaDB", "MongoDB", "SQLite"] },
  { label: { es: "Infraestructura", en: "Infrastructure" }, items: ["Linux", "Docker", "Bash", "AWS", "Azure", "Cloudflare", "vCenter", "Zabbix"] },
  { label: { es: "Bioinformática", en: "Bioinformatics" }, items: ["BLAST", "pandas", "Plotly"] },
];
