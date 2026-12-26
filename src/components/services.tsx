import { Pause, Play, Plus } from "lucide-react";

const services = [
  { title: "Shopify Development", copy: "Custom Shopify storefronts, theme customization, sections and features built around your brand." },
  { title: "Custom Websites", copy: "Fast, responsive websites and web applications built with React and Next.js." },
  { title: "Figma to Code", copy: "Pixel-perfect implementation of your designs with careful attention to every screen size." },
  { title: "E-commerce Development", copy: "Shopping experiences with custom functionality, checkout flows and management dashboards." },
  { title: "CRO & Store Improvements", copy: "Improving storefront usability, product pages and the customer journey." },
];

const strips = [
  ["Shopify Development", "Custom Websites", "E-commerce", "Figma to Code", "Landing Pages", "Creative Development"],
  ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Shopify Liquid", "Firebase", "JavaScript", "GSAP"],
];

export function ServicesMarquee() {
  return (
    <div className="portfolio-marquees">
      {strips.map((items, strip) => (
        <div key={items[0]} className={`marquee marquee-${strip === 0 ? "green" : "blue"}`}>
          <div className="marquee-track">
            {[0, 1].map((group) => (
              <ul key={group} className="marquee-group" aria-hidden={group > 0 || undefined}>
                {[0, 1].flatMap((repeat) => items.map((item) => (
                  <li key={`${repeat}-${item}`} aria-hidden={repeat > 0 || undefined}>{item}<span aria-hidden="true">✦</span></li>
                )))}
              </ul>
            ))}
          </div>
        </div>
      ))}
      <label className="marquee-control" title="Pause or play the marquee">
        <input type="checkbox" aria-label="Pause marquee motion" />
        <Pause size={14} aria-hidden="true" />
        <Play size={14} aria-hidden="true" />
      </label>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="portfolio-services" aria-labelledby="services-title">
      <div className="section-inner services-layout">
        <h2 id="services-title" className="portfolio-title">What I<br />do best.</h2>
        <div className="service-list">
          {services.map(({ title, copy }, index) => (
            <details name="services" key={title} className="service-row portfolio-disclosure" open={index === 0 || undefined}>
              <summary>
                <span className="service-index" aria-hidden="true">{String(index + 1).padStart(2, "0")} /</span>
                <h3>{title}</h3>
                <span className="service-icon"><Plus size={20} aria-hidden="true" /></span>
              </summary>
              <p>{copy}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
