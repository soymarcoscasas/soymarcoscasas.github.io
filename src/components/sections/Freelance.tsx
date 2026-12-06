import { Mail } from "lucide-react";
import { freelance } from "@/content/freelance";
import { profile } from "@/content/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sections } from "@/lib/sections";
import { formatIndex } from "@/lib/utils";

export function Freelance() {
  const index = sections.findIndex((section) => (section.id as string) === "freelance");

  return (
    <section id="freelance" aria-labelledby="freelance-titulo" className="scroll-mt-4 lg:scroll-mt-24">
      <SectionHeading
        id="freelance-titulo"
        number={index >= 0 ? formatIndex(index) : "--"}
        label="Freelance"
      />
      <p className="max-w-prose leading-relaxed text-muted">{freelance.intro}</p>
      {freelance.services.length > 0 && (
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {freelance.services.map((service) => (
            <li
              key={service}
              className="rounded-xl border border-line bg-surface/50 p-4 text-sm text-foreground"
            >
              {service}
            </li>
          ))}
        </ul>
      )}
      <a
        href={`mailto:${profile.email}`}
        className="mt-6 inline-flex items-center gap-2 rounded-md bg-button px-4 py-2.5 text-sm font-medium text-on-accent transition-colors duration-200 hover:bg-button-hover"
      >
        <Mail aria-hidden="true" className="size-4" />
        Hablemos de tu proyecto
      </a>
    </section>
  );
}
