import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { resume } from "@/app/lib/contact";
import ContactLinks from "@/components/ContactLinks";

export default function PortfolioNav({ page = "home" }: { page?: "home" | "catalog" | "project" }) {
  const isHome = page === "home";

  return (
    <nav className="portfolio-nav" aria-label="Main navigation">
      <Link href={isHome ? "#top" : "/"} className="portfolio-wordmark">byalidev</Link>
      <div className="portfolio-nav-actions">
        <Link href={isHome ? "#projects" : "/projects"} aria-current={page === "catalog" ? "page" : undefined}>Work</Link>
        <Link href={isHome ? "#experience" : "/#experience"} className="portfolio-nav-experience">Experience</Link>
        <a {...resume.link} aria-label={resume.label}>Resume</a>
        <details className="portfolio-nav-contact">
          <summary>Contact <ChevronDown size={16} aria-hidden="true" /></summary>
          <div className="portfolio-nav-contact-links">
            <a href="#contact">Start a project</a>
            <ContactLinks />
          </div>
        </details>
      </div>
    </nav>
  );
}
