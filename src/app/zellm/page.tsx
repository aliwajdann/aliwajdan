import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { zellm } from "@/app/lib/projects.mjs";
import PortfolioShell from "@/app/portfolio-shell";
import Footer from "@/components/Footer";
import PortfolioNav from "@/components/PortfolioNav";
import { ProjectPreview } from "@/components/projects";

export const metadata: Metadata = {
  title: "Zellm | Ali Wajdan",
  description: zellm.description,
};

export default function ZellmPage() {
  return (
    <PortfolioShell>
      <header className="project-catalog-header"><PortfolioNav page="project" /></header>
      <main id="main-content" className="project-catalog" tabIndex={-1}>
        <Link className="project-back-link" href="/projects">
          <ArrowLeft size={18} aria-hidden="true" /> Back to all projects
        </Link>
        <h1 className="portfolio-title">Zellm</h1>
        <div className="project-detail-intro">
          <p>{zellm.description}</p>
          <a className="portfolio-button portfolio-button-light" href={zellm.url} target="_blank" rel="noopener noreferrer" aria-label="Visit Zellm (opens in a new tab)">
            Visit Zellm <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        </div>
        <div className="project-detail-preview">
          <ProjectPreview project={zellm} sizes="(max-width: 960px) 90vw, 864px" full />
        </div>
        <section className="project-detail-copy" aria-labelledby="zellm-build">
          <h2 id="zellm-build">What I built</h2>
          <p>A custom jewelry storefront in Next.js for browsing products, with a Firebase-backed dashboard for managing the catalog.</p>
        </section>
      </main>
      <Footer />
    </PortfolioShell>
  );
}
