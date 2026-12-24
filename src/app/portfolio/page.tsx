import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import PortfolioShell from "@/app/portfolio-shell";
import Footer from "@/components/Footer";
import PortfolioNav from "@/components/PortfolioNav";

const details = [
  { label: "Timeline", value: "1 Week" },
  { label: "My Role", value: "Designer & Dev" },
  { label: "Type", value: "Personal Project" },
  { label: "Focus", value: "UX & Performance" },
];

const features = [
  { title: "Custom Branding", description: "Custom UI with gradients, glass effects, and motion to match personal branding" },
  { title: "Instant Clarity", description: "Hero section with instant clarity: who I am, what I do, what I offer" },
  { title: "Performance First", description: "Performance-optimized Next.js pages with lazy loading + smooth transitions" },
  { title: "Smart Structure", description: "Structured sections: Projects, Skills, Tools, Highlights, Stats" },
  { title: "Professional Extras", description: "Resume download + preview functionality for easy hiring" },
];

const results = [
  { label: "More Leads", value: "60%" },
  { label: "Monthly Views", value: "5k+" },
  { label: "Recognition", value: "Top 10%" },
];

const designDecisions = [
  { title: "Visual Hierarchy", description: "Every section is designed to guide the eye naturally. From hero to contact, the flow tells a story that builds trust and showcases expertise progressively." },
  { title: "Performance Focus", description: "Lazy loading, optimized images, and efficient animations ensure lightning-fast load times. First impressions matter, and speed is part of the experience." },
];

function CaseSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="portfolio-case-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function CaseCards({ items }: { items: readonly { title: string; description: string }[] }) {
  return (
    <div className="portfolio-case-cards">
      {items.map(({ title, description }) => (
        <div className="process-card" key={title}>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      ))}
    </div>
  );
}

function CaseFacts({ items }: { items: readonly { label: string; value: string }[] }) {
  return (
    <dl className="portfolio-case-facts">
      {items.map(({ label, value }) => (
        <div className="process-card" key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function PortfolioCaseStudy() {
  return (
    <PortfolioShell>
      <header className="project-catalog-header"><PortfolioNav page="project" /></header>
      <main id="main-content" className="project-catalog" tabIndex={-1}>
        <article id="case-study" className="portfolio-case">
          <Link href="/#projects" prefetch={false} className="project-back-link">
            <ArrowLeft size={16} aria-hidden="true" /> Back to Projects
          </Link>
          <p className="project-category">Personal Branding</p>
          <h1 className="portfolio-title">Personal Portfolio</h1>
          <p className="portfolio-case-subtitle">Modern Developer Identity</p>
          <div className="project-detail-intro">
            <p>A sleek, responsive portfolio designed to represent my skills, projects, and personality. It focuses on performance, clarity, and visual storytelling—helping clients understand my expertise instantly.</p>
            <Link href="/" prefetch={false} target="_blank" rel="noopener noreferrer" className="portfolio-button portfolio-button-light">
              View Live Site <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <CaseFacts items={details} />
          <CaseSection title="Tech Stack">
            <ul className="tool-list">
              {["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "React Hooks"].map((tech) => <li key={tech}>{tech}</li>)}
            </ul>
          </CaseSection>
          <CaseSection title="The Problem">
            <p>I needed a portfolio that looked modern, clean, and professional—without feeling generic. Something that reflects who I am, shows real projects, and convinces a client or recruiter in 10 seconds. It had to stand out in a sea of cookie-cutter portfolios while remaining accessible and fast.</p>
          </CaseSection>
          <CaseSection title="The Solution">
            <CaseCards items={features} />
          </CaseSection>
          <CaseSection title="Outcome & Impact">
            <CaseFacts items={results} />
            <p>The portfolio helped me position myself as a professional developer. It is fast, modern, and immediately communicates my value. It also increased confidence while applying for jobs and talking to clients. The clean design and smooth animations create a memorable first impression that sets me apart from the competition.</p>
          </CaseSection>
          <CaseSection title="Design Decisions">
            <CaseCards items={designDecisions} />
          </CaseSection>
          <CaseSection title="Need a portfolio that stands out?">
            <p>Let me help you build your digital identity.</p>
            <Link href="/#contact" prefetch={false} className="portfolio-button portfolio-button-light">Get in Touch</Link>
          </CaseSection>
        </article>
      </main>
      <Footer />
    </PortfolioShell>
  );
}
