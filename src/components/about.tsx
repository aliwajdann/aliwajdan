import Image from "next/image";
import { Download, MapPin } from "lucide-react";
import portrait from "@/app/portrait.png";
import { resume } from "@/app/lib/contact";
import { OrbitSticker } from "@/components/Stickers";
import Experience from "@/components/Experience";

export default function About() {
  return (
    <section id="about" className="portfolio-about section-inner" aria-labelledby="about-title">
      <div className="about-copy">
        <h2 className="portfolio-title" id="about-title">The human<br />behind the code.</h2>
        <p className="about-intro">Hey, I’m Ali Wajdan, a creative web developer based in Pakistan.</p>
        <p>I work with businesses, founders, and creative teams to turn ideas and designs into websites that feel as good as they look. I build everything from custom Shopify storefronts to full-stack e-commerce platforms.</p>
        <p>Outside client work, I’m building my jewelry brand, <a href="https://zellm.shop/" target="_blank" rel="noreferrer">Zellm</a>, and exploring new ways to make the web more interesting.</p>
        <a className="portfolio-button button-paper" {...resume.link}>Download résumé <Download size={17} aria-hidden="true" /></a>
      </div>
      <figure className="about-portrait">
        <div className="about-photo">
          <Image src={portrait} alt="Black-and-white portrait of Ali Wajdan against an orange background" fill sizes="(max-width: 680px) 75vw, (max-width: 1100px) 34vw, 420px" />
        </div>
        <figcaption><MapPin size={16} aria-hidden="true" /> Rawalpindi, Pakistan <span>@byalidev</span></figcaption>
        <OrbitSticker className="about-orbit" />
      </figure>
      <Experience />
    </section>
  );
}
