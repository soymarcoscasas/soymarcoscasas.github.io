"use client";

import { useEffect, useRef } from "react";

export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    const query = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!element || !query.matches) return;

    let frame = 0;
    const handleMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        element.style.setProperty("--spot-x", `${event.clientX}px`);
        element.style.setProperty("--spot-y", `${event.clientY}px`);
        element.style.opacity = "1";
      });
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handleMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 hidden bg-[radial-gradient(560px_at_var(--spot-x)_var(--spot-y),var(--color-spotlight),transparent_80%)] opacity-0 transition-opacity duration-300 lg:pointer-fine:motion-safe:block"
    />
  );
}
