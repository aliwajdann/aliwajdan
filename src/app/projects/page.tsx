import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import PortfolioShell from "@/app/portfolio-shell";
import Footer from "@/components/Footer";
import PortfolioNav from "@/components/PortfolioNav";
import { ProjectCatalog } from "@/components/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore Ali Wajdan’s Shopify storefronts and custom React and full-stack projects.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <PortfolioShell>
      <header id="top"><PortfolioNav page="catalog" /></header>
      <main id="main-content" className="project-catalog" tabIndex={-1}>
        <Link className="project-back-link" href="/#projects">
          <ArrowLeft size={18} aria-hidden="true" /> Back to selected work
        </Link>
        <h1 className="portfolio-title">All projects.</h1>
        <ProjectCatalog />
      </main>
      <Footer />
    </PortfolioShell>
  );
}
