// src/data/studies.ts
export type Study = {
  id: string;
  period: string;
  title: string;
  place: string;
  details: string;
};

export const STUDIES: Study[] = [
  {
    id: "carrera",
    period: "Año – Año",
    title: "Tu carrera / tecnicatura",
    place: "Nombre de la institución",
    details: "Descripción corta de la carrera o enfoque principal.",
  },
  {
    id: "curso-front",
    period: "Año",
    title: "Curso de React / Frontend",
    place: "Plataforma / academia",
    details:
      "Curso orientado a desarrollo de interfaces con React y buenas prácticas.",
  },
  {
    id: "curso-back",
    period: "Año",
    title: "Curso de Node.js / Backend",
    place: "Plataforma / academia",
    details:
      "APIs REST, autenticación y conexión con bases de datos usando Node.js.",
  },
];
