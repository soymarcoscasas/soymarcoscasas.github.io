import type { Skills } from "@/lib/types";

export const skills: Skills = {
  groups: [
    {
      title: "Frontend",
      items: ["Next.js", "React", "TypeScript", "JavaScript", "HTML", "Tailwind CSS"],
    },
    {
      title: "Datos del servidor",
      items: ["TanStack Query", "Cookies de sesión HttpOnly", "SSE"],
    },
    {
      title: "Backend",
      items: ["Java", "PHP", "MySQL"],
    },
    {
      title: "CMS y e-commerce",
      items: ["WordPress", "Shopify"],
    },
    {
      title: "Infraestructura",
      items: ["Docker"],
    },
    {
      title: "IA",
      items: ["Desarrollo con agentes de IA"],
    },
    {
      title: "Herramientas",
      items: ["Git", "GitHub", "npm"],
    },
  ],
  basics: [
    { name: "Go", note: "para integrar el frontend con la API" },
    { name: "AWS" },
  ],
};
