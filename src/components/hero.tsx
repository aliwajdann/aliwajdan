import Image from "next/image";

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
        <a href="#contact" data-magnetic><span>Start a project</span></a>
      </nav>
      <h1 className="hero-title">
        <span className="hero-line"><span>Stores</span></span>{" "}
        <span className="hero-line"><span>with a</span></span>{" "}
        <span className="hero-line"><span>pulse.</span></span>
      </h1>
      <p>I’m Ali. I design and build Shopify stores and Next.js web apps that feel alive.</p>
    </header>
  );
}
