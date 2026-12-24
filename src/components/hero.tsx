import Image from "next/image";
import { ArrowDownRight, Download } from "lucide-react";
import { resume } from "@/app/lib/contact";
import PortfolioNav from "@/components/PortfolioNav";

export default function Hero() {
  return (
    <header className="portfolio-hero" id="top">
      <PortfolioNav />
      <div className="hero-composition">
        <div className="hero-identity">
          <p className="hero-name">Ali Wajdan</p>
          <h1 className="hero-title">
            <span>Creative</span>{" "}
            <span>Full-Stack &amp;</span>{" "}
            <span className="hero-title-specialty"><span>Shopify</span>{" "}<span>Developer</span></span>
          </h1>
        </div>
        <figure className="hero-art" aria-hidden="true">
          <Image src="/portfolio-ring.svg" alt="" width={640} height={640} loading="eager" unoptimized />
        </figure>
        <div className="hero-actions">
          <a className="portfolio-button hero-button hero-button-primary" href="#projects">
            Explore My Work <ArrowDownRight size={20} aria-hidden="true" />
          </a>
          <a className="portfolio-button hero-button hero-button-secondary" {...resume.link}>
            Download Résumé <Download size={19} aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
