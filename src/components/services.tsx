const services = [
  { title: "Shopify stores", copy: "Custom themes and pages built from your design." },
  { title: "Web apps", copy: "React and Next.js frontends, with Node or Firebase behind them." },
  { title: "Conversion fixes", copy: "Cleaner interfaces and fewer steps between a visitor and an order." },
  { title: "Motion", copy: "Scroll animation and 3D with GSAP, Lenis and Three.js." },
];

export function ServicesStrip() {
  return (
    <div className="portfolio-strip" aria-hidden="true">
      <div className="strip-track" data-strip-track>
        {[0, 1].map((copy) => (
          <div className="strip-set" key={copy}>
            {[0, 1].map((repeat) =>
              services.map(({ title }) => <span key={`${repeat}-${title}`}>{title}</span>)
            )}
          </div>
        ))}
      </div>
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
