export const sections = [
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "proyecto", label: "Proyecto" },
  { id: "experiencia", label: "Experiencia" },
  { id: "con-que-trabajo", label: "Con qué trabajo" },
  { id: "formacion", label: "Formación" },
  { id: "contacto", label: "Contacto" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export const sectionIds: readonly SectionId[] = sections.map((section) => section.id);
