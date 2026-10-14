import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { privacy } from "@/content/privacy";
import { profile } from "@/content/profile";
import { Footer } from "@/components/layout/Footer";
import { socialMetadata } from "@/lib/site";

const title = "Política de privacidad";
const description = `Cómo trata ${profile.name} los datos del formulario de contacto de esta web.`;

export const metadata: Metadata = {
  title,
  description,
  ...socialMetadata("/privacidad/", `${title} · ${profile.name}`, description),
};

const PENDING = /(\[CONFIRMAR[^\]]*\])/;

function PolicyText({ text }: { text: string }) {
  return text.split(PENDING).map((part, i) =>
    PENDING.test(part) ? (
      <mark key={i} className="rounded bg-accent-soft px-1 text-foreground">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:px-12 lg:py-24">
      <Link
        href="/"
        className="group inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors duration-200 hover:text-accent-text"
      >
        <ArrowLeft
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5"
        />
        Volver al inicio
      </Link>

      <main id="contenido" className="mt-10">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Política de privacidad
        </h1>
        <p className="mt-3 font-mono text-xs text-muted">
          Última actualización: <PolicyText text={privacy.updated} />
        </p>

        <div className="mt-10 space-y-10">
          {privacy.sections.map((section, i) => (
            <section key={section.title} aria-labelledby={`politica-${i}`}>
              <h2
                id={`politica-${i}`}
                className="font-mono text-sm tracking-wide text-accent-text lowercase"
              >
                {section.title}
              </h2>
              <div className="mt-3 max-w-prose space-y-3 leading-relaxed text-muted">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>
                    <PolicyText text={paragraph} />
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
