import { experience } from "@/content/experience";
import { ExperienceItem } from "@/components/sections/ExperienceItem";
import { Section } from "@/components/ui/Section";

export function Experience() {
  return (
    <Section id="experiencia">
      <ol className="space-y-12 lg:space-y-4 lg:pointer-fine:[&:hover>li:not(:hover)]:opacity-50">
        {experience.map((item) => (
          <ExperienceItem key={`${item.company}-${item.period.start}`} item={item} />
        ))}
      </ol>
    </Section>
  );
}
