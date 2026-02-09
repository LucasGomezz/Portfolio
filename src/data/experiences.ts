// src/data/experiences.ts
export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  remote?: boolean;
  bullets: string[];
  stack: string[];
};

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-apyme",
    role: "Desarrollador FullStack Freelance",
    company: "APYME",
    period: "Enero 2025 – Marzo 2025 · Remoto",
    remote: true,
    bullets: [
      "Migración de contenido estático a un diseño moderno y responsive.",
      "Panel de administración para gestión dinámica de noticias.",
    ],
    stack: ["Next.js", "React", "Node.js"],
  },
  {
    id: "exp-cabp",
    role: "Desarrollador FullStack Freelance",
    company: "CABP (Asociación de Boxeo)",
    period: "Junio 2025 – Agosto 2025 · Remoto",
    remote: true,
    bullets: [
      "Frontend moderno y responsive.",
      "Backend en Node.js + TypeScript para peleas, eventos y perfiles.",
      "Integración frontend–backend para datos actualizados.",
    ],
    stack: ["React", "Next.js", "Node.js", "TypeScript"],
  },
  {
    id: "exp-energy",
    role: "Desarrollador Web (Landing)",
    company: "EnergyFitness",
    period: "Septiembre 2025 · Remoto",
    remote: true,
    bullets: [
      "Landing orientada a conversión con diseño claro.",
      "Optimización para dispositivos móviles.",
    ],
    stack: ["Next.js", "React"],
  },
  {
    id: "exp-santamarta",
    role: "Desarrollador FullStack Freelance",
    company: "Escuela Santa Marta",
    period: "Septiembre 2025 – En desarrollo · Remoto",
    remote: true,
    bullets: [
      "Sistema interno para gestión de novedades.",
      "Foco en rendimiento y escalabilidad futura.",
    ],
    stack: ["Next.js", "React", "Node.js", "TypeScript"],
  },
];
