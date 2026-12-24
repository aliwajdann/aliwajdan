import { Pause, Play } from "lucide-react";

const services = [
  { title: "Shopify stores", copy: "Custom themes and pages built from your design." },
  { title: "Web apps", copy: "React and Next.js frontends, with Node or Firebase behind them." },
  { title: "Conversion fixes", copy: "Cleaner interfaces and fewer steps between a visitor and an order." },
  { title: "Motion", copy: "Scroll animation and 3D with GSAP, Lenis and Three.js." },
];

const marqueeItems = ["SHOPIFY DEVELOPMENT", "CREATIVE DEVELOPMENT", "FULL-STACK ENGINEERING", "E-COMMERCE", "FIGMA TO CODE"];

export function ServicesMarquee() {
  return (
    <div className="portfolio-strip">
      <div className="portfolio-strip-window">
        <div className="portfolio-strip-track">
          {[false, true].map((duplicate) => (
            <ul key={String(duplicate)} className="portfolio-strip-group" role="list" aria-hidden={duplicate || undefined}>
              {marqueeItems.map((item) => (
                <li key={item}>{item}<span aria-hidden="true">✦</span></li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <label className="portfolio-strip-control">
        <input type="checkbox" aria-label="Pause marquee" />
        <Pause size={19} aria-hidden="true" className="marquee-pause-icon" />
        <Play size={19} aria-hidden="true" className="marquee-play-icon" />
      </label>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="portfolio-services" aria-labelledby="services-title">
      <h2 id="services-title" className="portfolio-title">What I do</h2>
      <div>
        {services.map(({ title, copy }) => (
          <div key={title} className="service-row card-motion card-shadow">
            <h3>{title}</h3>
            <p>{copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
