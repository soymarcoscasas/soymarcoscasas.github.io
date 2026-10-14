import { Fragment } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { RouteDivider } from "@/components/ui/RouteDivider";
import { Section } from "@/components/ui/Section";
import { sections } from "@/lib/sections";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl px-6 md:px-12 lg:flex lg:justify-between lg:gap-12 lg:px-16">
      <Sidebar />
      <main id="contenido" className="pt-12 pb-24 lg:w-7/12 lg:py-24">
        {sections.map((section, i) => (
          <Fragment key={section.id}>
            {i > 0 && <RouteDivider />}
            <Section id={section.id}>
              <div className="min-h-[50vh]" />
            </Section>
          </Fragment>
        ))}
      </main>
    </div>
  );
}
