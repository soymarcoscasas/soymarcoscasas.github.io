import type { Experience } from "@/lib/types";
import { RichText } from "@/components/ui/RichText";
import { TagList } from "@/components/ui/Tag";

export function ExperienceItem({ item }: { item: Experience }) {
  return (
    <li className="relative grid gap-2 rounded-xl p-0 transition-all duration-300 sm:grid-cols-[11rem_1fr] sm:gap-6 lg:-mx-5 lg:p-5 lg:pointer-fine:hover:bg-surface lg:pointer-fine:hover:shadow-[inset_0_0_0_1px_var(--color-line)]">
      <p className="font-mono text-xs leading-6 text-muted">{item.period.label}</p>
      <div>
        <h3 className="leading-snug font-semibold text-foreground">
          {item.role}
          <span className="block font-normal text-muted">{item.company}</span>
        </h3>
        <ul className="mt-3 max-w-prose space-y-2 text-sm leading-relaxed text-muted">
          {item.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2.5">
              <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
              <span>
                <RichText text={highlight} />
              </span>
            </li>
          ))}
        </ul>
        {item.tech.length > 0 && (
          <TagList tags={item.tech} label="Tecnologías" className="mt-4" />
        )}
      </div>
    </li>
  );
}
