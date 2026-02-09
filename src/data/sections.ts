// src/data/sections.ts
export type SectionKey = "estudios" | "experiencia" | "proyectos" | "habilidades";

export const SECTIONS: Array<{ key: SectionKey; label: string }> = [
  { key: "estudios", label: "Estudios" },
  { key: "experiencia", label: "Experiencia" },
  { key: "proyectos", label: "Proyectos" },
  { key: "habilidades", label: "Habilidades" },
];

export const SECTION_TITLES: Record<SectionKey, string> = {
  estudios: "Estudios",
  experiencia: "Experiencia",
  proyectos: "Proyectos",
  habilidades: "Habilidades",
};
