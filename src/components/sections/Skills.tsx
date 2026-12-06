import { skills } from "@/content/skills";
import { Section } from "@/components/ui/Section";
import { SkillTag } from "@/components/ui/SkillTag";

export function Skills() {
  return (
    <Section id="con-que-trabajo">
      <dl className="space-y-5">
        {skills.groups.map((group) => (
          <div key={group.title} className="grid gap-2 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt className="font-mono text-xs leading-8 text-muted">{group.title}</dt>
            <dd>
              <ul aria-label={group.title} className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li key={skill.name}>
                    <SkillTag skill={skill} />
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 rounded-xl border border-dashed border-route p-5">
        <h3 className="font-mono text-xs text-muted">Nociones básicas</h3>
        <ul className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          {skills.basics.map((skill) => (
            <li key={skill.name} className="flex flex-wrap items-center gap-2 text-xs text-muted">
              <SkillTag skill={skill} />
              {skill.note && <span>{skill.note}</span>}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
