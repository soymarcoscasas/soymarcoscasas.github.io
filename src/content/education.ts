import type { EducationData } from "@/lib/types";

export const education: EducationData = {
  studies: [
    {
      title: "Técnico Superior en Desarrollo de Aplicaciones Multiplataforma",
      status: "Cursando",
      period: { label: "2026 – 2027", start: "2026", end: "2027" },
    },
    {
      title: "Técnico Superior en Desarrollo de Aplicaciones Web",
      center: "IES El Cañaveral",
      period: { label: "2024 – 2026", start: "2024", end: "2026" },
    },
    {
      title: "Bachillerato",
      center: "Carmen Martín Gaite",
      place: "Navalcarnero",
      period: { label: "2021 – 2023", start: "2021", end: "2023" },
    },
  ],
  languages: ["Español", "Inglés"],
};
