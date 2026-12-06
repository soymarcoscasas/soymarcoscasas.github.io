import Image from "next/image";
import { Download } from "lucide-react";
import { profile } from "@/content/profile";
import { SectionNav } from "@/components/layout/SectionNav";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Sidebar() {
  return (
    <header className="relative pt-16 pb-4 sm:pt-24 lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-5/12 lg:flex-col lg:justify-between lg:py-24">
      <ThemeToggle className="absolute top-4 right-0 sm:top-8" />
      <div>
        <div className="flex items-start gap-4 sm:gap-6 lg:gap-5">
          <div className="flex shrink-0 flex-col items-center gap-3">
            <div className="rounded-full border border-line bg-surface p-1">
              <Image
                {...profile.photo}
                alt={profile.photo.alt}
                loading="eager"
                className="size-20 rounded-full object-cover sm:size-24"
              />
            </div>
            <a
              href={profile.cv.href}
              download={profile.cv.fileName}
              className="inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-2 text-xs font-medium whitespace-nowrap text-foreground transition-colors duration-200 hover:border-accent hover:text-accent-text"
            >
              <Download aria-hidden="true" className="size-3.5" />
              Descargar CV
            </a>
          </div>
          <div className="min-w-0 pt-1">
            <h1 className="text-3xl font-bold tracking-tight text-foreground min-[400px]:text-4xl sm:text-5xl lg:text-4xl xl:text-[2.75rem]">
              {profile.name}
            </h1>
            <p className="mt-3 text-base font-medium text-balance text-foreground sm:text-xl">{profile.headline}</p>
          </div>
        </div>
        <SectionNav />
      </div>
      <SocialLinks className="mt-8 -ml-2.5" />
    </header>
  );
}
