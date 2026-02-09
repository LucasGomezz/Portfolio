// src/data/skills.ts
export type SkillGroupId = "frontend" | "backend" | "tools";

export type SkillGroup = {
  id: SkillGroupId;
  label: string;
  description: string;
  skills: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    description:
      "Interfaz de usuario, experiencia y componentización pensando en diseño responsivo.",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"],
  },
  {
    id: "backend",
    label: "Backend",
    description:
      "APIs, lógica de negocio y comunicación con bases de datos para proyectos escalables.",
    skills: ["Node.js", "Express", "TypeScript", "REST APIs"],
  },
  {
    id: "tools",
    label: "Herramientas",
    description:
      "Herramientas del día a día para trabajar en equipo, versionado y calidad de código.",
    skills: ["Git", "GitHub", "Vite", "VS Code", "Postman"],
  },
];
