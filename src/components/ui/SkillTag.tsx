import { ExternalLink } from "@/components/ui/ExternalLink";
import { TechIcon } from "@/components/ui/TechIcon";
import type { Skill } from "@/lib/types";

const baseClass =
  "inline-flex items-center gap-2 rounded-md border border-line px-3 py-1.5 font-mono text-xs leading-5 text-foreground";

export function SkillTag({ skill }: { skill: Skill }) {
  const content = (
    <>
      <TechIcon logo={skill.logo} />
      {skill.name}
    </>
  );

  if (!skill.url) return <span className={baseClass}>{content}</span>;

  return (
    <ExternalLink
      href={skill.url}
      className={`${baseClass} transition-colors duration-200 hover:border-accent hover:text-accent-text`}
    >
      {content}
    </ExternalLink>
  );
}
