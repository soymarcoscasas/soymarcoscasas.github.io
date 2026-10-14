import { skills } from "@/content/skills";
import { Section } from "@/components/ui/Section";
import { TagList } from "@/components/ui/Tag";

export function Skills() {
  return (
    <Section id="con-que-trabajo">
      <dl className="space-y-5">
        {skills.groups.map((group) => (
          <div key={group.title} className="grid gap-2 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt className="font-mono text-xs leading-7 text-muted">{group.title}</dt>
            <dd>
              <TagList tags={group.items} label={group.title} />
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 rounded-xl border border-dashed border-route p-5">
        <h3 className="font-mono text-xs text-muted">Nociones básicas</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {skills.basics.map((skill) => (
            <li
              key={skill.name}
              className="rounded-full border border-line px-3 py-1 text-xs leading-5 text-muted"
            >
              <span className="font-mono text-foreground">{skill.name}</span>
              {skill.note && <span>, {skill.note}</span>}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
