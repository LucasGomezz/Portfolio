// src/data/projects.ts
export type ProjectStatus = "online" | "wip" | "private";

export type Project = {
  id: string;
  label: string;
  title: string;
  org: string;
  period: string;
  remote?: boolean;
  description: string;
  bullets: string[];
  tech: string[];
  status?: ProjectStatus;
  demoUrl?: string;
  note?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "apyme",
    label: "APYME",
    title: "Desarrollador FullStack Freelance",
    org: "APYME",
    period: "Enero 2025 – Marzo 2025",
    remote: true,
    description:
      "Rediseño del sitio institucional y desarrollo de un panel interno para gestionar noticias de forma dinámica.",
    bullets: [
      "Migración de contenido estático a un diseño moderno y responsive.",
      "Panel de administración para creación y edición de noticias.",
    ],
    tech: ["Next.js", "React", "Node.js"],
    status: "online",
    demoUrl: "https://www.apyme.org.ar/",
  },
  {
    id: "cabp",
    label: "CABP",
    title: "Desarrollador FullStack Freelance",
    org: "CABP (Asociación de Boxeo)",
    period: "Junio 2025 – Agosto 2025",
    remote: true,
    description:
      "Sistema para gestionar peleas, eventos y perfiles de boxeadores, con frontend y backend integrados.",
    bullets: [
      "Diseño de interfaz web moderna y responsive.",
      "Backend en Node.js + TypeScript para gestionar peleas, eventos y boxeadores.",
      "Integración entre frontend y backend para datos siempre actualizados.",
    ],
    tech: ["React", "Next.js", "Node.js", "TypeScript"],
    status: "private",
    note: "Repositorio privado (disponible bajo solicitud).",
  },
  {
    id: "energyfitness",
    label: "EnergyFitness",
    title: "Desarrollador Web (Landing)",
    org: "EnergyFitness",
    period: "Septiembre 2025",
    remote: true,
    description:
      "Landing page orientada a conversión para un gimnasio, con foco en claridad visual y mobile-first.",
    bullets: [
      "Diseño limpio y enfocado en los servicios del gimnasio.",
      "Adaptación a dispositivos móviles.",
    ],
    tech: ["Next.js", "React"],
    status: "online",
    demoUrl: "https://energyfitgym.com.ar/",
  },
  {
    id: "santamarta",
    label: "Esc. Santa Marta",
    title: "Desarrollador FullStack Freelance",
    org: "Escuela Santa Marta",
    period: "Septiembre 2025 – En desarrollo",
    remote: true,
    description:
      "Plataforma interna para gestión de novedades y comunicación institucional de la escuela.",
    bullets: [
      "Interfaz moderna y adaptable a distintos dispositivos.",
      "Sistema de gestión de novedades dinámico.",
      "Optimización para escalabilidad del proyecto.",
    ],
    tech: ["Next.js", "React", "Node.js", "TypeScript"],
    status: "wip",
    note: "Proyecto en desarrollo.",
  },
];
