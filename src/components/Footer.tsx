import { resume } from "@/app/lib/contact";
import ContactLinks from "@/components/ContactLinks";

export function Closing() {
  return (
    <section className="portfolio-closing" aria-label="Working together">
      <p>One developer. You talk to the person who writes every line.</p>
    </section>
  );
}

export default function Footer() {
  return (
    <footer className="portfolio-footer" id="contact">
      <h2>Let’s talk.</h2>
      <div className="portfolio-footer-actions">
        <a className="portfolio-button" href="https://instagram.com/byalidev" data-magnetic>
          <span>Message @byalidev</span>
        </a>
        <ContactLinks className="portfolio-button" />
        <a className="portfolio-button" {...resume.link}>{resume.label}</a>
      </div>
    </footer>
  );
}
