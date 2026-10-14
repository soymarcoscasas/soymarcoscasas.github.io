import { Fragment } from "react";
import { profile } from "@/content/profile";
import { SectionNav } from "@/components/layout/SectionNav";
import { SocialLinks } from "@/components/ui/SocialLinks";

const headlineParts = profile.headline.split(" · ");

export function Sidebar() {
  return (
    <header className="pt-16 pb-4 sm:pt-24 lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-5/12 lg:flex-col lg:justify-between lg:py-24">
      <div>
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1 text-xs text-muted">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
          {profile.status}
        </p>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-lg font-medium text-foreground sm:text-xl">
          {headlineParts.map((part, i) => (
            <Fragment key={part}>
              <span className="whitespace-nowrap">
                {part}
                {i < headlineParts.length - 1 && " ·"}
              </span>{" "}
            </Fragment>
          ))}
        </p>
        <p className="mt-4 max-w-xs leading-relaxed text-muted">{profile.tagline}</p>
        <SectionNav />
      </div>
      <SocialLinks className="mt-8 -ml-2.5" />
    </header>
  );
}
