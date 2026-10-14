import type { ReactNode } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sections, type SectionId } from "@/lib/sections";
import { formatIndex } from "@/lib/utils";

export function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  const index = sections.findIndex((section) => section.id === id);
  const headingId = `${id}-titulo`;

  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-4 lg:scroll-mt-24">
      <SectionHeading id={headingId} number={formatIndex(index)} label={sections[index].label} />
      {children}
    </section>
  );
}
