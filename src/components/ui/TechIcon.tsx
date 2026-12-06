import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Bot, Cookie, Radio, RefreshCw, ShoppingBag, type LucideIcon } from "lucide-react";
import type { TechLogo } from "@/lib/types";

// "mono": logos oscuros de origen; se pintan con el color del texto para que se vean en los dos temas.
type Source = { file: string; mono?: boolean } | { icon: LucideIcon };

const sources: Record<TechLogo, Source> = {
  nextjs: { file: "nextjs/nextjs-plain", mono: true },
  react: { file: "react/react-original" },
  typescript: { file: "typescript/typescript-original" },
  javascript: { file: "javascript/javascript-original" },
  html: { file: "html5/html5-original" },
  tailwind: { file: "tailwindcss/tailwindcss-original" },
  "tanstack-query": { icon: RefreshCw },
  cookie: { icon: Cookie },
  sse: { icon: Radio },
  java: { file: "java/java-original" },
  php: { file: "php/php-original" },
  mysql: { file: "mysql/mysql-original", mono: true },
  wordpress: { file: "wordpress/wordpress-plain", mono: true },
  shopify: { icon: ShoppingBag },
  docker: { file: "docker/docker-original" },
  ai: { icon: Bot },
  git: { file: "git/git-original" },
  github: { file: "github/github-original", mono: true },
  npm: { file: "npm/npm-original-wordmark" },
  go: { file: "go/go-original" },
  aws: { file: "amazonwebservices/amazonwebservices-original", mono: true },
};

// Se ejecuta solo al compilar: el SVG queda incrustado en el HTML, sin peticiones a terceros.
function dataUri(file: string): string {
  const svg = readFileSync(join(process.cwd(), "node_modules/devicon/icons", `${file}.svg`));
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}

export function TechIcon({ logo }: { logo: TechLogo }) {
  const source = sources[logo];

  if ("icon" in source) {
    const Icon = source.icon;
    return <Icon aria-hidden="true" className="size-4 shrink-0 text-accent-text" />;
  }

  const uri = dataUri(source.file);

  if (source.mono) {
    const mask = `url("${uri}") center / contain no-repeat`;
    return <span aria-hidden="true" className="size-4 shrink-0 bg-current" style={{ mask }} />;
  }

  // eslint-disable-next-line @next/next/no-img-element -- SVG incrustado: next/image no aporta nada.
  return <img src={uri} alt="" width={16} height={16} className="size-4 shrink-0" />;
}
