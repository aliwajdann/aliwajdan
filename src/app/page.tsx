import PortfolioShell from "./portfolio-shell";
import PortfolioNav from "@/components/PortfolioNav";
import Hero from "@/components/hero";
import About from "@/components/about";
import Services, { ServicesMarquee } from "@/components/services";
import Projects from "@/components/projects";
import Footer from "@/components/Footer";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <PortfolioShell>
      <header id="top"><PortfolioNav /></header>
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <ServicesMarquee />
        <Projects />
        <Services />
        <About />
      </main>
      <Footer />
    </PortfolioShell>
  );
}
