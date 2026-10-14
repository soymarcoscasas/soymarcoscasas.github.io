import { proactrip } from "@/content/projects";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Section } from "@/components/ui/Section";

export function Projects() {
  return (
    <Section id="proyecto">
      <ProjectCard project={proactrip} />
    </Section>
  );
}
