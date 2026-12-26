"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useRef, useState } from "react";

export default function PortfolioNav({ page = "home" }: { page?: "home" | "catalog" | "project" }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const home = page === "home" ? "" : "/";

  return (
    <nav className="portfolio-nav" aria-label="Main navigation" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <Link href={home || "#top"} className="portfolio-wordmark" onClick={() => setOpen(false)}>Ali Wajdan</Link>
      <button
        className="menu-toggle"
        type="button"
        ref={toggle}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="site-links"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
      </button>
      <div className="nav-panel" id="site-links" data-open={open || undefined}>
        <a href={`${home}#projects`} onClick={() => setOpen(false)}>Selected Work</a>
        <a href={`${home}#about`} onClick={() => setOpen(false)}>About Me</a>
        <a href={`${home}#services`} onClick={() => setOpen(false)}>Services</a>
        <a className="portfolio-button" href="#contact" onClick={() => setOpen(false)}>
          Let’s Talk <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
    </nav>
  );
}
