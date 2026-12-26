import { ArrowUp, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { contact } from "@/app/lib/contact";
import Contact from "@/components/contact";

export default function Footer({ heading, description, website }: {
  heading?: ReactNode;
  description?: string;
  website?: { href: string; label: string };
} = {}) {
  return (
    <footer className="portfolio-footer" id="contact">
      <div className="section-inner">
        <div className="footer-contact">
          <div>
            <h2 className="portfolio-title">{heading ?? <>Have an idea?<br />Let’s build it.</>}</h2>
            {description && <p className="footer-description">{description}</p>}
          </div>
          <div className="footer-actions">
            <Contact />
            {website && <a className="text-link footer-website" href={website.href} target="_blank" rel="noreferrer">{website.label} <ArrowUpRight size={18} aria-hidden="true" /></a>}
          </div>
        </div>
        <div className="footer-links">
          <div className="footer-socials" aria-label="Social links">
            {[contact.linkedin, contact.github, contact.instagram].map(({ label, link }) => (
              <a key={label} className="text-link" {...link}>{label} <ArrowUpRight size={17} aria-hidden="true" /></a>
            ))}
          </div>
          <a className="text-link top-link" href="#top">Back to top <ArrowUp size={18} aria-hidden="true" /></a>
        </div>
        <p className="footer-wordmark">Ali Wajdan</p>
        <div className="footer-meta"><small>© {new Date().getFullYear()} Ali Wajdan</small><small>@byalidev</small></div>
      </div>
    </footer>
  );
}
