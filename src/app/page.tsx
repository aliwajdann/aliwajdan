import localFont from "next/font/local";
import Hero from "@/components/hero";
import About from "@/components/about";
import Services, { ServicesStrip } from "@/components/services";
import Projects from "@/components/projects";
import Process from "@/components/Process";
import Tools from "@/components/Tools";
import FAQ from "@/components/FAQ";
import Footer, { Closing } from "@/components/Footer";
import PortfolioMotion from "@/components/PortfolioMotion";
import "./portfolio-home.css";


const anton = localFont({ src: "./fonts/anton.woff2", weight: "400", variable: "--portfolio-display", display: "swap" });
const instrumentSans = localFont({
  src: "./fonts/instrumentsans.woff2",
  weight: "400 700",
  variable: "--portfolio-body",
  display: "swap",
});

export default function Home() {
  return (
    <div id="portfolio-home" className={`portfolio-home ${anton.variable} ${instrumentSans.variable}`}>
      <Hero />
      <ServicesStrip />
      <main>
        <About />
        <Services />
        <Projects />
        <Process />
        <Tools />
        <FAQ />
        <Closing />
      </main>
      <Footer />
      <PortfolioMotion />
    </div>
  );
}
