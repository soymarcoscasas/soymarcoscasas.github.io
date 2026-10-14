import type { Metadata } from "next";
import { profile } from "@/content/profile";

export const siteUrl = "https://soymarcoscasas.github.io";

export const siteTitle = `${profile.name} · Desarrollador web`;

export const siteDescription = `${profile.headline}. ${profile.tagline}`;

// Deben coincidir con --background en src/app/globals.css (claro y oscuro).
export const themeColors = { light: "#faf7f2", dark: "#0b1424" } as const;

export const ogImage = {
  url: "/images/og.png",
  width: 1200,
  height: 630,
  alt: `${profile.name}, ${profile.headline}`,
};

export function socialMetadata(path: string, title: string, description: string): Metadata {
  return {
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "es_ES",
      url: path,
      siteName: profile.name,
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}
