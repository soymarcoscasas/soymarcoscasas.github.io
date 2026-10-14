import { Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { cn } from "@/lib/utils";

const linkClass =
  "inline-flex size-10 items-center justify-center rounded-md text-muted transition-colors duration-200 hover:text-accent-text";

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-2", className)} aria-label="Redes y contacto">
      <li>
        <ExternalLink
          href={profile.github}
          aria-label="GitHub (se abre en una pestaña nueva)"
          className={linkClass}
        >
          <GithubIcon className="size-5" />
        </ExternalLink>
      </li>
      <li>
        <ExternalLink
          href={profile.linkedin}
          aria-label="LinkedIn (se abre en una pestaña nueva)"
          className={linkClass}
        >
          <LinkedinIcon className="size-5" />
        </ExternalLink>
      </li>
      <li>
        <a href={`mailto:${profile.email}`} aria-label={`Correo: ${profile.email}`} className={linkClass}>
          <Mail className="size-5" aria-hidden="true" />
        </a>
      </li>
    </ul>
  );
}
