import { useSyncExternalStore } from "react";
import { DARK_QUERY, type Theme } from "@/lib/theme";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(DARK_QUERY);
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  query.addEventListener("change", onChange);
  return () => {
    observer.disconnect();
    query.removeEventListener("change", onChange);
  };
}

function getTheme(): Theme {
  const chosen = document.documentElement.getAttribute("data-theme");
  if (chosen === "light" || chosen === "dark") return chosen;
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

// En el servidor no se conoce el tema: devuelve null hasta que la página está en el navegador.
export function useTheme(): Theme | null {
  return useSyncExternalStore(subscribe, getTheme, () => null);
}
