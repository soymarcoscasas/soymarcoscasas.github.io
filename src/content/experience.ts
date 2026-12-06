import type { Experience } from "@/lib/types";

export const experience: Experience[] = [
  {
    role: "Prácticas de desarrollo web",
    company: "Performance Time S.L.",
    period: { label: "enero – mayo de 2026", start: "2026-01", end: "2026-05" },
    highlights: [
      "Me encargué de la web oficial de *La Cosa Tiene Tela* (tienda en Shopify), modificando el código de la plantilla para mejorar la interfaz. La tienda ya no está online.",
      "Creé *Webesport*, una web de venta de ropa deportiva, con WordPress.",
      "Coordiné a un grupo de compañeros de primer curso.",
    ],
    tech: ["JavaScript", "Java", "HTML", "Tailwind CSS", "MySQL", "WordPress", "Shopify"],
  },
  {
    role: "Prácticas de diseño y marketing digital",
    company: "Bodegas Andrés Díaz",
    period: { label: "febrero – abril de 2025", start: "2025-02", end: "2025-04" },
    highlights: [
      "Diseño de contenido visual y piezas publicitarias para los canales sociales de la marca, orientadas a promocionarla y darle visibilidad.",
    ],
    tech: ["Blender", "Figma", "HTML", "CSS"],
  },
];
