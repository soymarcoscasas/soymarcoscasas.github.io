import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { ExternalLink } from "@/components/ui/ExternalLink";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-dashed border-route pt-6 font-mono text-xs text-muted">
      <p>
        © {year} {profile.name}
      </p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <Link href="/privacidad" className="transition-colors duration-200 hover:text-accent-text">
          Privacidad
        </Link>
        <ExternalLink
          href={profile.siteRepo}
          className="group inline-flex items-center gap-1 transition-colors duration-200 hover:text-accent-text"
        >
          Código de esta web
          <ArrowUpRight
            aria-hidden="true"
            className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </ExternalLink>
      </div>
    </footer>
  );
}
