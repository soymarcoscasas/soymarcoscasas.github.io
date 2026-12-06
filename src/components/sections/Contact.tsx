import { Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { ContactForm } from "@/components/sections/ContactForm";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Section } from "@/components/ui/Section";

const links = [
  { label: "Correo", value: profile.email, href: `mailto:${profile.email}`, icon: Mail, external: false },
  { label: "GitHub", value: profile.githubUser, href: profile.github, icon: GithubIcon, external: true },
  { label: "LinkedIn", value: profile.linkedinUser, href: profile.linkedin, icon: LinkedinIcon, external: true },
];

const rowClass =
  "group flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-md border border-line px-4 py-3 text-sm transition-colors duration-200 hover:border-accent";

export function Contact() {
  return (
    <Section id="contacto">
      <p className="mb-8 max-w-prose leading-relaxed text-muted">{profile.status}</p>

      <ContactForm />

      <ul className="mt-10 space-y-3">
        {links.map(({ label, value, href, icon: Icon, external }) => {
          const Anchor = external ? ExternalLink : "a";
          return (
            <li key={label}>
              <Anchor href={href} className={rowClass}>
                <span className="inline-flex items-center gap-2 font-medium text-foreground">
                  <Icon aria-hidden="true" className="size-4" />
                  {label}
                </span>
                <span className="ml-auto font-mono text-xs break-all text-muted transition-colors duration-200 group-hover:text-accent-text">
                  {value}
                </span>
              </Anchor>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
