import { Footer } from "@/components/layout/Footer";
import { Sidebar } from "@/components/layout/Sidebar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
// import { Freelance } from "@/components/sections/Freelance";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { RouteDivider } from "@/components/ui/RouteDivider";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl px-6 md:px-12 lg:flex lg:justify-between lg:gap-12 lg:px-16">
      <Sidebar />
      <div className="pt-12 pb-12 lg:w-7/12 lg:pt-24">
        <main id="contenido">
          <About />
          <RouteDivider />
          <Projects />
          <RouteDivider />
          <Experience />
          <RouteDivider />
          <Skills />
          <RouteDivider />
          <Education />
          <RouteDivider />
          {/*
            Sección Freelance, oculta hasta tener contenido real. Para activarla:
            1. Rellena src/content/freelance.ts con datos reales.
            2. Añade { id: "freelance", label: "Freelance" } en src/lib/sections.ts, antes de "contacto".
            3. Descomenta el import de arriba y estas dos líneas:
          <Freelance />
          <RouteDivider />
          */}
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
