"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { applyTheme, readStoredTheme, THEME_STORAGE_KEY } from "@/lib/theme";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const theme = useTheme();
  const timer = useRef<number>(undefined);

  // En desarrollo React puede quitar el atributo de <html> al remontar: se vuelve a aplicar.
  useLayoutEffect(() => {
    const stored = readStoredTheme();
    if (stored) applyTheme(stored);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    window.clearTimeout(timer.current);
    root.classList.add("theme-transition");
    applyTheme(next);
    timer.current = window.setTimeout(() => root.classList.remove("theme-transition"), 300);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Sin almacenamiento disponible, la elección dura hasta recargar.
    }
  };

  const label =
    theme === null ? "Cambiar tema" : theme === "dark" ? "Activar modo claro" : "Activar modo oscuro";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex size-10 items-center justify-center rounded-full border border-line text-foreground transition-colors duration-200 hover:border-accent hover:text-accent-text",
        className,
      )}
    >
      <Sun aria-hidden="true" className="[display:var(--show-sun)] size-5" />
      <Moon aria-hidden="true" className="[display:var(--show-moon)] size-5" />
    </button>
  );
}
