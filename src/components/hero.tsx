import Image from "next/image";
import portrait from "@/app/hero-portrait.png";
import { projectImagePath, zellm } from "@/app/lib/projects.mjs";
import HeroButton from "@/components/HeroButton";
import { CursorSticker, MakerBadge, OrbitSticker } from "@/components/Stickers";

export default function Hero() {
  return (
    <section className="portfolio-hero" aria-labelledby="hero-title">
      <div className="hero-composition">
        <div className="hero-identity">
          <p className="sticker-label hero-label">For ambitious brands</p>
          <h1 className="hero-title" id="hero-title">
            <span><span>Good products</span></span>{" "}
            <span><span>deserve better</span></span>{" "}
            <span><span>websites.</span></span>
          </h1>
        </div>
        <div className="hero-copy">
          <p>I’m Ali, a creative developer building custom websites and Shopify stores that look good, work beautifully, and help businesses grow.</p>
          <HeroButton />
        </div>
        <div className="hero-art">
          <figure className="hero-portrait">
            <Image src={portrait} alt="Ali Wajdan" fill sizes="(max-width: 680px) 32vw, (max-width: 1024px) 18vw, 216px" loading="eager" />
            <OrbitSticker className="hero-orbit" />
          </figure>
          <figure className="hero-store">
            <Image src={projectImagePath(zellm, "desktop")} alt="A preview of Ali’s Zellm storefront" fill sizes="(max-width: 680px) 41vw, (max-width: 1024px) 22vw, 252px" loading="eager" />
            <MakerBadge />
            <CursorSticker />
          </figure>
        </div>
      </div>
    </section>
  );
}
