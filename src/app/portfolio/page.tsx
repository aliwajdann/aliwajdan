import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import PortfolioShell from "@/app/portfolio-shell";
import Footer from "@/components/Footer";
import PortfolioNav from "@/components/PortfolioNav";

export const metadata: Metadata = {
  title: "Portfolio case study",
  description: "How Ali Wajdan built this creative development and Shopify portfolio.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioCaseStudy() {
  return (
    <PortfolioShell>
      <header id="top"><PortfolioNav page="project" /></header>
      <main id="main-content" className="project-catalog" tabIndex={-1}>
        <article id="case-study">
          <Link className="project-back-link" href="/#projects">
            <ArrowLeft size={18} aria-hidden="true" /> Back to selected work
          </Link>
          <h1 className="portfolio-title">Personal portfolio.</h1>
          <div className="project-detail-intro">
            <p>I built this portfolio to show the work I do for brands, from responsive Shopify pages to a complete e-commerce platform like Zellm.</p>
            <Link href="/" className="portfolio-button">View portfolio <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <dl className="case-facts">
            <div><dt>My role</dt><dd>Design and development</dd></div>
            <div><dt>Stack</dt><dd>Next.js, TypeScript, CSS</dd></div>
            <div><dt>Focus</dt><dd>Responsive design and accessibility</dd></div>
          </dl>
          <section className="project-detail-copy">
            <h2>The design</h2>
            <p>The homepage pairs a three-line headline with a portrait and a preview of Zellm. Below it, the project gallery shows the live work and describes my role in each engagement.</p>
          </section>
          <section className="project-detail-copy">
            <h2>The build</h2>
            <p>The gallery uses fresh desktop and mobile screen captures, served locally. On smaller screens, visitors can swipe between projects and open either screenshot in an expanded preview.</p>
          </section>
        </article>
      </main>
      <Footer />
    </PortfolioShell>
  );
}
