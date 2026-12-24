import Hero from "@/components/hero";
import About from "@/components/about";
import Services, { ServicesMarquee } from "@/components/services";
import Projects from "@/components/projects";
import Experience from "@/components/Experience";
import Process from "@/components/Process";
import Tools from "@/components/Tools";
import FAQ from "@/components/FAQ";
import Footer, { Closing } from "@/components/Footer";
import PortfolioShell from "./portfolio-shell";

export default function Home() {
  return (
    <PortfolioShell>
      <Hero />
      <ServicesMarquee />
      <main id="main-content" tabIndex={-1}>
        <Projects />
        <Experience />
        <About />
        <Services />
        <Process />
        <Tools />
        <FAQ />
        <Closing />
      </main>
      <Footer />
    </PortfolioShell>
  );
}
