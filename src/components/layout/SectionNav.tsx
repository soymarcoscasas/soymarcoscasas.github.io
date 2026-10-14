"use client";

import { useActiveSection } from "@/hooks/useActiveSection";
import { sectionIds, sections } from "@/lib/sections";
import { cn, formatIndex } from "@/lib/utils";

export function SectionNav() {
  const active = useActiveSection(sectionIds);
  const activeIndex = sections.findIndex((section) => section.id === active);

  return (
    <nav aria-label="Secciones" className="mt-14 hidden lg:block">
      <ol className="relative">
        <span
          aria-hidden="true"
          className="absolute top-4 bottom-4 left-[5px] border-l border-dashed border-route"
        />
        {sections.map((section, i) => {
          const isActive = i === activeIndex;
          const isPassed = i < activeIndex;

          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={isActive ? "location" : undefined}
                className="group flex items-center gap-4 py-2"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative size-[11px] shrink-0 rounded-full border-2 transition-all duration-200",
                    isActive && "scale-125 border-accent bg-accent ring-4 ring-accent-soft",
                    isPassed && "border-accent bg-background",
                    !isActive && !isPassed && "border-route bg-background group-hover:border-accent",
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "font-mono text-xs transition-colors duration-200",
                    isActive ? "text-accent-text" : "text-muted",
                  )}
                >
                  {formatIndex(i)}
                </span>
                <span
                  className={cn(
                    "text-sm font-medium transition-all duration-200",
                    isActive
                      ? "translate-x-1 text-foreground"
                      : "text-muted group-hover:translate-x-1 group-hover:text-foreground",
                  )}
                >
                  {section.label}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
