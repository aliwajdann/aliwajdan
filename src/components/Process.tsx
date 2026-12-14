const steps = [
  { title: "Plan", copy: "We agree on who it’s for and what a visitor should do." },
  { title: "Build", copy: "You see a working preview early and tell me what to change." },
  { title: "Launch", copy: "We put it live, then fix the spots where people get stuck." },
];

export default function Process() {
  return (
    <section className="portfolio-process" aria-labelledby="process-title">
      <h2 className="portfolio-title" id="process-title">How I work</h2>
      <ol className="process-cards">
        {steps.map(({ title, copy }) => (
          <li className="process-card card-motion card-shadow" key={title}>
            <h3>{title}</h3>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
