import { themeColors } from "@/lib/site";

export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "tema";
export const DARK_QUERY = "(prefers-color-scheme: dark)";

// Se ejecuta en <head>, antes de pintar: aplica la elección guardada para que no haya parpadeo.
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark")return;document.documentElement.setAttribute("data-theme",t);var c=${JSON.stringify(themeColors)};document.addEventListener("DOMContentLoaded",function(){document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.content=c[t]})})}catch(e){}})()`;

export function readStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

export function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute("data-theme", theme);
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((meta) => (meta.content = themeColors[theme]));
}
