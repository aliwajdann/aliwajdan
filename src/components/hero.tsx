import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { resume } from "@/app/lib/contact";
import ContactLinks from "@/components/ContactLinks";

export default function Hero() {
  return (
    <header className="portfolio-hero" id="top">
      <div className="hero-ring" data-hero-ring aria-hidden="true">
        <div className="hero-ring-fallback">
          <Image src="/portfolio-ring.svg" alt="" fill sizes="(max-width: 767px) min(76vw, 470px), (max-width: 980px) 100vw, 980px" unoptimized preload />
        </div>
        <div className="hero-ring-canvas" data-ring-canvas />
      </div>
      <nav className="portfolio-nav" aria-label="Main navigation">
        <a href="#top" className="portfolio-wordmark">byalidev</a>
        <div className="portfolio-nav-actions">
          <a href="#contact" data-magnetic><span>Start a project</span></a>
          <details className="portfolio-nav-contact">
            <summary aria-label="Contact links"><ChevronDown size={18} aria-hidden="true" /></summary>
            <div className="portfolio-nav-contact-links"><ContactLinks /></div>
          </details>
        </div>
      </nav>
      <h1 className="hero-title">
        <span className="hero-line"><span>Stores</span></span>{" "}
        <span className="hero-line"><span>with a</span></span>{" "}
        <span className="hero-line"><span>pulse.</span></span>
      </h1>
      <div className="portfolio-hero-intro">
        <p>I’m Ali. I design and build Shopify stores and Next.js web apps that feel alive.</p>
        <a className="portfolio-button" {...resume.link}>{resume.label}</a>
      </div>
    </header>
  );
}
