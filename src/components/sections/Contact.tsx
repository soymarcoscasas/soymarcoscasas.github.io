import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { ContactForm } from "@/components/sections/ContactForm";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Section } from "@/components/ui/Section";

const links = [
  { label: "LinkedIn", href: profile.linkedin, icon: LinkedinIcon },
  { label: "GitHub", href: profile.github, icon: GithubIcon },
];

export function Contact() {
  return (
    <Section id="contacto">
      <p className="mb-8 max-w-prose leading-relaxed text-muted">{profile.status}</p>

      <ContactForm />

      <ul className="mt-10 flex flex-wrap gap-3">
        {links.map(({ label, href, icon: Icon }) => (
          <li key={label}>
            <ExternalLink
              href={href}
              className="group inline-flex items-center gap-2 rounded-md border border-line px-4 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent hover:text-accent-text"
            >
              <Icon className="size-4" />
              {label}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text"
              />
            </ExternalLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}
