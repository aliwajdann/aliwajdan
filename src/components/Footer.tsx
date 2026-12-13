export function Closing() {
  return (
    <section className="portfolio-closing" aria-label="Working together">
      <p data-reveal>One developer. You talk to the person who writes every line.</p>
    </section>
  );
}

export default function Footer() {
  return (
    <footer className="portfolio-footer" id="contact">
      <h2 data-reveal>Let’s talk.</h2>
      <a className="portfolio-button" href="https://instagram.com/byalidev" data-magnetic>
        <span>Message @byalidev</span>
      </a>
    </footer>
  );
}
