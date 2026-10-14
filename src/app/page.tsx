import { Sidebar } from "@/components/layout/Sidebar";
import { About } from "@/components/sections/About";
import { RouteDivider } from "@/components/ui/RouteDivider";
import { Section } from "@/components/ui/Section";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl px-6 md:px-12 lg:flex lg:justify-between lg:gap-12 lg:px-16">
      <Sidebar />
      <main id="contenido" className="pt-12 pb-24 lg:w-7/12 lg:py-24">
        <About />
        <RouteDivider />
        <Section id="proyecto">
          <div className="min-h-[50vh]" />
        </Section>
        <RouteDivider />
        <Section id="experiencia">
          <div className="min-h-[50vh]" />
        </Section>
        <RouteDivider />
        <Section id="con-que-trabajo">
          <div className="min-h-[50vh]" />
        </Section>
        <RouteDivider />
        <Section id="formacion">
          <div className="min-h-[50vh]" />
        </Section>
        <RouteDivider />
        <Section id="contacto">
          <div className="min-h-[50vh]" />
        </Section>
      </main>
    </div>
  );
}
