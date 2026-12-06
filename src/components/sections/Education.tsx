import { education } from "@/content/education";
import { Section } from "@/components/ui/Section";

export function Education() {
  return (
    <Section id="formacion">
      <ol className="space-y-6">
        {education.studies.map((study) => (
          <li key={study.title} className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <p className="font-mono text-xs leading-6 text-muted">{study.period.label}</p>
            <div>
              <h3 className="leading-snug font-semibold text-foreground">{study.title}</h3>
              <p className="text-muted">
                {[study.status, study.center, study.place].filter(Boolean).join(", ")}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-8 grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-6">
        <h3 className="font-mono text-xs leading-6 text-muted">Idiomas</h3>
        <p className="text-foreground">{education.languages.join(" · ")}</p>
      </div>
    </Section>
  );
}
