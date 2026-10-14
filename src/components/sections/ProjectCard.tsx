import Image from "next/image";
import { ArrowUpRight, CircleCheck, CircleDashed, CirclePause } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { FeatureState, Project } from "@/lib/types";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { TagList } from "@/components/ui/Tag";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { cn } from "@/lib/utils";

const featureStates: { state: FeatureState; label: string; icon: LucideIcon; iconClass: string }[] = [
  { state: "ok", label: "Funciona", icon: CircleCheck, iconClass: "text-accent-text" },
  { state: "wip", label: "En desarrollo", icon: CircleDashed, iconClass: "text-muted" },
  { state: "off", label: "Desactivado", icon: CirclePause, iconClass: "text-muted" },
];

const listFormat = new Intl.ListFormat("es", { type: "conjunction" });

const buttonBase =
  "inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors duration-200";

export function ProjectCard({ project }: { project: Project }) {
  const { frontend, backend } = project.repos;

  return (
    <article className="rounded-xl border border-line bg-surface/50 p-5 transition-colors duration-300 hover:border-accent/40 sm:p-6">
      <header className="flex items-center gap-3">
        <Image
          src={project.logo.src}
          alt={project.logo.alt}
          width={project.logo.width}
          height={project.logo.height}
          className="h-8 w-auto"
        />
        <div>
          <p className="font-mono text-xs text-muted">Proyecto destacado</p>
          <h3 className="text-xl font-semibold text-foreground">{project.name}</h3>
        </div>
      </header>

      <p className="mt-4 max-w-prose leading-relaxed text-muted">{project.summary}</p>

      <div className="mt-6">
        <ProjectGallery images={project.images} />
      </div>

      <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
        {project.roles.map((role) => (
          <div key={role.who} className="contents">
            <dt className="font-mono text-xs leading-5 text-muted">{role.what}</dt>
            <dd className="text-foreground">
              {role.href ? (
                <ExternalLink
                  href={role.href}
                  className="text-accent-text underline-offset-4 hover:underline"
                >
                  {role.who}
                </ExternalLink>
              ) : (
                role.who
              )}
            </dd>
          </div>
        ))}
      </dl>

      <TagList tags={project.stack} label="Stack del frontend" className="mt-6" />

      <div className="mt-6 space-y-2 text-sm">
        <h4 className="font-mono text-xs text-muted">Estado</h4>
        <ul className="space-y-2">
          {featureStates.map(({ state, label, icon: Icon, iconClass }) => {
            const features = project.features.filter((feature) => feature.state === state);
            if (features.length === 0) return null;
            const notes = features.flatMap((feature) => (feature.note ? [feature.note] : []));

            return (
              <li key={state} className="flex gap-2.5">
                <Icon aria-hidden="true" className={cn("mt-0.5 size-4 shrink-0", iconClass)} />
                <p className="text-muted">
                  <span className="font-medium text-foreground">{label}: </span>
                  {listFormat.format(features.map((feature) => feature.label))}.
                  {notes.length > 0 && ` ${notes.join(" ")}`}
                </p>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <ExternalLink
          href={frontend.href}
          className={cn(buttonBase, "bg-accent text-on-accent hover:bg-accent-hover")}
        >
          <GithubIcon className="size-4" />
          {frontend.label}
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </ExternalLink>
        <ExternalLink
          href={backend.href}
          className={cn(
            buttonBase,
            "border border-line text-foreground hover:border-accent hover:text-accent-text",
          )}
        >
          <GithubIcon className="size-4" />
          {backend.label}
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </ExternalLink>
      </div>
      {backend.fork && (
        <p className="mt-3 text-xs leading-relaxed text-muted">
          {backend.label}: fork de{" "}
          <ExternalLink
            href={backend.fork.of.href}
            className="font-mono text-accent-text underline-offset-4 hover:underline"
          >
            {backend.fork.of.label}
          </ExternalLink>{" "}
          {backend.fork.note}.
        </p>
      )}
    </article>
  );
}
