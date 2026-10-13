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
      note: "Fork con dos correcciones para arrancarlo en local.",
      upstream: {
        label: "ProacTrip/Backend",
        href: "https://github.com/ProacTrip/Backend",
      },
    },
  },
  features: [
    { label: "Vuelos", state: "ok" },
    { label: "Hoteles", state: "ok" },
    { label: "Cuenta", state: "ok" },
    { label: "Entorno", state: "ok" },
    { label: "Tiempo real", state: "ok" },
    { label: "Administración", state: "ok" },
    {
      label: "Búsqueda con IA",
      state: "off",
      note: "Necesita un proveedor de IA en el backend.",
    },
    { label: "Checkout", state: "wip" },
    { label: "Favoritos", state: "wip" },
  ],
  logo: {
    src: "/images/proactrip/logoMostrar.png",
    alt: "Logo de ProacTrip",
    width: 447,
    height: 563,
  },
  images: [
    {
      src: "/images/proactrip/home.jpg",
      alt: "Página de inicio de ProacTrip con un destino destacado a pantalla completa y tarjetas de otros destinos.",
      width: 1600,
      height: 819,
    },
    {
      src: "/images/proactrip/hoteles.jpg",
      alt: "Búsqueda de hoteles en ProacTrip: lista de alojamientos con filtros y un mapa con los precios.",
      width: 1600,
      height: 823,
    },
    {
      src: "/images/proactrip/vuelos.png",
      alt: "Resultados de una búsqueda de vuelos en ProacTrip, con filtros por aerolínea, escalas y precio.",
      width: 2527,
      height: 1301,
    },
    {
      src: "/images/proactrip/detalle-vuelo.png",
      alt: "Detalle de un vuelo en ProacTrip con horarios, aeropuertos y opciones de reserva.",
      width: 2536,
      height: 1295,
    },
    {
      src: "/images/proactrip/login.jpg",
      alt: "Pantalla de inicio de sesión de ProacTrip.",
      width: 1600,
      height: 818,
    },
  ],
};
