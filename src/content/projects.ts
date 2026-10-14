import type { Project } from "@/lib/types";

export const proactrip: Project = {
  name: "ProacTrip",
  summary:
    "Plataforma de viajes: búsqueda de vuelos y hoteles, mapa con precios, clima y ubicación del visitante, cuenta de usuario y panel de administración.",
  stack: [
    "Next.js 16",
    "React 19",
    "TypeScript 5",
    "Tailwind CSS 4",
    "TanStack Query 5",
    "Leaflet",
  ],
  roles: [
    { who: "Marcos", what: "Frontend" },
    { who: "@soyAurelio", href: "https://github.com/soyAurelio", what: "Backend en Go" },
  ],
  repos: {
    frontend: {
      label: "Código del frontend",
      href: "https://github.com/soymarcoscasas/proactrip-frontend",
    },
    backend: {
      label: "Código del backend",
      href: "https://github.com/soymarcoscasas/proactrip-backend",
      fork: {
        of: { label: "ProacTrip/Backend", href: "https://github.com/ProacTrip/Backend" },
        note: "con dos correcciones para arrancarlo en local",
      },
    },
  },
  features: [
    { label: "vuelos", state: "ok" },
    { label: "hoteles", state: "ok" },
    { label: "cuenta", state: "ok" },
    { label: "entorno", state: "ok" },
    { label: "tiempo real", state: "ok" },
    { label: "administración", state: "ok" },
    { label: "checkout", state: "wip" },
    { label: "favoritos", state: "wip" },
    {
      label: "búsqueda con IA",
      state: "off",
      note: "Necesita un proveedor de IA en el backend.",
    },
  ],
  logo: {
    src: "/images/proactrip/logo.webp",
    alt: "Logo de ProacTrip",
    width: 102,
    height: 128,
  },
  images: [
    {
      src: "/images/proactrip/home.webp",
      alt: "Página de inicio de ProacTrip con un destino destacado a pantalla completa y tarjetas de otros destinos.",
      width: 1600,
      height: 819,
      thumb: { src: "/images/proactrip/miniaturas/home.webp", alt: "", width: 480, height: 245 },
    },
    {
      src: "/images/proactrip/hoteles.webp",
      alt: "Búsqueda de hoteles en ProacTrip: lista de alojamientos con filtros y un mapa con los precios.",
      width: 1600,
      height: 823,
      thumb: { src: "/images/proactrip/miniaturas/hoteles.webp", alt: "", width: 480, height: 247 },
    },
    {
      src: "/images/proactrip/vuelos.webp",
      alt: "Resultados de una búsqueda de vuelos en ProacTrip, con filtros por aerolínea, escalas y precio.",
      width: 1600,
      height: 824,
      thumb: { src: "/images/proactrip/miniaturas/vuelos.webp", alt: "", width: 480, height: 247 },
    },
    {
      src: "/images/proactrip/detalle-vuelo.webp",
      alt: "Detalle de un vuelo en ProacTrip con horarios, aeropuertos y opciones de reserva.",
      width: 1600,
      height: 817,
      thumb: { src: "/images/proactrip/miniaturas/detalle-vuelo.webp", alt: "", width: 480, height: 245 },
    },
    {
      src: "/images/proactrip/login.webp",
      alt: "Pantalla de inicio de sesión de ProacTrip.",
      width: 1600,
      height: 818,
      thumb: { src: "/images/proactrip/miniaturas/login.webp", alt: "", width: 480, height: 245 },
    },
  ],
};
