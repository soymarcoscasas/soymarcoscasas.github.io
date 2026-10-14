import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Página no encontrada",
};

export default function NotFound() {
  return (
    <main id="contenido" className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16 md:px-12">
      <p className="font-mono text-sm text-accent-text">404 · parada no encontrada</p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
        Esta página no está en la ruta
      </h1>
      <p className="mt-4 max-w-prose leading-relaxed text-muted">
        Puede que el enlace esté mal escrito o que la página ya no exista.
      </p>

      <div aria-hidden="true" className="mt-10 flex max-w-sm items-center gap-3">
        <span className="size-3 shrink-0 rounded-full bg-accent" />
        <span className="h-px flex-1 bg-[repeating-linear-gradient(90deg,var(--color-route)_0_6px,transparent_6px_12px)]" />
        <span className="size-3 shrink-0 rounded-full border-2 border-route" />
        <span className="h-px flex-1 bg-[repeating-linear-gradient(90deg,var(--color-route)_0_6px,transparent_6px_12px)]" />
        <span className="grid size-6 shrink-0 place-items-center rounded-full border-2 border-dashed border-error font-mono text-xs text-error">
          ?
        </span>
      </div>

      <Link
        href="/"
        className="group mt-10 inline-flex w-fit items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-on-accent transition-colors duration-200 hover:bg-accent-hover"
      >
        <ArrowLeft
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5"
        />
        Volver al inicio
      </Link>
    </main>
  );
}
