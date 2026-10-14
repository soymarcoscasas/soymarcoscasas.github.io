"use client";

import Image from "next/image";
import { useState } from "react";
import type { Screenshot } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProjectGallery({ images }: { images: Screenshot[] }) {
  const [selected, setSelected] = useState(0);
  const main = images[selected];

  return (
    <div>
      <a
        href={main.src}
        target="_blank"
        rel="noopener noreferrer"
        className="block overflow-hidden rounded-lg border border-line"
      >
        <Image
          src={main.src}
          alt={main.alt}
          width={main.width}
          height={main.height}
          className="aspect-[16/8.2] w-full object-cover object-top"
        />
        <span className="sr-only">Ver captura a tamaño completo (se abre en una pestaña nueva)</span>
      </a>
      <ul aria-label="Capturas de ProacTrip" className="mt-3 grid grid-cols-5 gap-2">
        {images.map((image, i) => (
          <li key={image.src}>
            <button
              type="button"
              onClick={() => setSelected(i)}
              aria-pressed={i === selected}
              aria-label={`Mostrar captura: ${image.alt}`}
              className={cn(
                "block w-full overflow-hidden rounded-md border transition-all duration-200",
                i === selected
                  ? "border-accent ring-2 ring-accent-soft"
                  : "border-line opacity-60 hover:opacity-100",
              )}
            >
              <Image
                src={image.thumb.src}
                alt={image.thumb.alt}
                width={image.thumb.width}
                height={image.thumb.height}
                className="aspect-video w-full object-cover object-top"
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
