const tools = [
  "HTML", "CSS", "JavaScript", "React", "Redux", "Next.js", "Shopify",
  "Node", "Express", "Postgres", "Firebase", "GSAP", "Three.js",
];

export default function Tools() {
  return (
    <section className="portfolio-tools" aria-labelledby="tools-title">
      <h2 className="portfolio-title" id="tools-title" data-reveal>My tools</h2>
      <ul className="tool-list" data-reveal>
        {tools.map((tool) => <li key={tool}>{tool}</li>)}
      </ul>
    </section>
  );
}
