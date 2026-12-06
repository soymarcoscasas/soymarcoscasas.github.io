import type { Skills } from "@/lib/types";

export const skills: Skills = {
  groups: [
    {
      title: "Frontend",
      items: [
        { name: "Next.js", logo: "nextjs", url: "https://nextjs.org" },
        { name: "React", logo: "react", url: "https://react.dev" },
        { name: "TypeScript", logo: "typescript", url: "https://www.typescriptlang.org" },
        { name: "JavaScript", logo: "javascript", url: "https://developer.mozilla.org/es/docs/Web/JavaScript" },
        { name: "HTML", logo: "html", url: "https://html.spec.whatwg.org" },
        { name: "Tailwind CSS", logo: "tailwind", url: "https://tailwindcss.com" },
      ],
    },
    {
      title: "Datos del servidor",
      items: [
        { name: "TanStack Query", logo: "tanstack-query", url: "https://tanstack.com/query" },
        {
          name: "Cookies de sesión HttpOnly",
          logo: "cookie",
          url: "https://developer.mozilla.org/es/docs/Web/HTTP/Guides/Cookies",
        },
        { name: "SSE", logo: "sse", url: "https://html.spec.whatwg.org/multipage/server-sent-events.html" },
      ],
    },
    {
      title: "Backend",
      items: [
        { name: "Java", logo: "java", url: "https://www.java.com/es/" },
        { name: "PHP", logo: "php", url: "https://www.php.net" },
        { name: "MySQL", logo: "mysql", url: "https://www.mysql.com" },
      ],
    },
    {
      title: "CMS y e-commerce",
      items: [
        { name: "WordPress", logo: "wordpress", url: "https://wordpress.org" },
        { name: "Shopify", logo: "shopify", url: "https://www.shopify.com/es" },
      ],
    },
    {
      title: "Infraestructura",
      items: [{ name: "Docker", logo: "docker", url: "https://www.docker.com" }],
    },
    {
      title: "IA",
      items: [{ name: "Desarrollo con agentes de IA", logo: "ai" }],
    },
    {
      title: "Herramientas",
      items: [
        { name: "Git", logo: "git", url: "https://git-scm.com" },
        { name: "GitHub", logo: "github", url: "https://github.com" },
        { name: "npm", logo: "npm", url: "https://www.npmjs.com" },
      ],
    },
  ],
  basics: [
    { name: "Go", logo: "go", url: "https://go.dev", note: "para integrar el frontend con la API" },
    { name: "AWS", logo: "aws", url: "https://aws.amazon.com/es/" },
  ],
};
