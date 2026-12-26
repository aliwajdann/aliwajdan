import { existsSync } from "node:fs";
import { join } from "node:path";
import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { captureViewports, featuredProjects, projectImagePath, projects, type Project } from "@/app/lib/projects.mjs";
import ProjectSlider from "@/components/ProjectSlider";
import PreviewDialog from "@/components/PreviewDialog";

function availableImage(project: Project, variant: "desktop" | "mobile" | "full") {
  const path = projectImagePath(project, variant);
  return existsSync(join(process.cwd(), "public", path)) ? path : undefined;
}

export function ProjectPreview({ project, sizes, full = false }: { project: Project; sizes: string; full?: boolean }) {
  const desktop = availableImage(project, "desktop");
  const mobile = (full || project.id === "frula") && availableImage(project, "mobile");
  if (!desktop) return <div className="project-placeholder">Live preview currently unavailable</div>;

  const alt = project.screenshotAlt;
  const desktopImage = getImageProps({ src: desktop, alt, ...captureViewports.desktop, sizes }).props;
  const mobileImage = mobile && getImageProps({
    src: mobile, alt, ...captureViewports.mobile, sizes: full ? "92vw" : "82vw",
  }).props;

  return (
    <picture className={full ? "project-screenshot-full" : "project-screenshot"} data-mobile-capture={mobileImage ? "" : undefined}>
      {mobileImage && <source media="(max-width: 680px)" srcSet={mobileImage.srcSet} sizes={mobileImage.sizes} {...captureViewports.mobile} />}
      {/* getImageProps supplies responsive Next.js image optimization for picture. */}
      <img {...desktopImage} alt={alt} draggable={false} />
    </picture>
  );
}

function ProjectCard({ project, heading: Heading, flagship = false }: { project: Project; heading: "h2" | "h3"; flagship?: boolean }) {
  const { id, title, role, description, url, caseStudy, tags, color, screenshotAlt } = project;
  const desktop = availableImage(project, "desktop");
  const mobile = availableImage(project, "mobile");
  const sizes = flagship
    ? "(max-width: 680px) 70vw, (max-width: 1200px) 76vw, 990px"
    : "(max-width: 680px) 74vw, (max-width: 1000px) 39vw, 600px";

  return (
    <article className="project-card" aria-labelledby={`${id}-title`} style={{ "--project-color": color } as CSSProperties}>
      <div className="project-visual">
        {desktop ? (
          <PreviewDialog title={title} alt={screenshotAlt} images={{ desktop, mobile }} full={availableImage(project, "full")}>
            <ProjectPreview project={project} sizes={sizes} />
            {flagship && mobile && (
              <span className="project-phone" aria-hidden="true">
                <Image src={mobile} alt="" {...captureViewports.mobile} sizes="(max-width: 680px) 23vw, (max-width: 1100px) 12vw, 170px" draggable={false} />
              </span>
            )}
          </PreviewDialog>
        ) : <ProjectPreview project={project} sizes={sizes} />}
      </div>
      <div className="project-card-info">
        <div className="project-card-name">
          <p className="project-role">{role}</p>
          <Heading id={`${id}-title`}>{title}</Heading>
        </div>
        <div className="project-card-details">
          <p>{description}</p>
          <ul className="project-tags" role="list">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        </div>
        <div className="project-card-actions">
          <a className="portfolio-button button-paper" href={url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${title} website (opens in a new tab)`}>
            Visit website <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          {caseStudy && <Link className="text-link" href={caseStudy}>Case study <ArrowRight size={16} aria-hidden="true" /></Link>}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="portfolio-projects section-inner" aria-labelledby="featured-projects-title">
      <div className="project-section-heading">
        <div>
          <p className="sticker-label project-label">The good stuff</p>
          <h2 id="featured-projects-title" className="portfolio-title">Selected<br />work.</h2>
        </div>
        <Link className="text-link all-projects-link" href="/projects">
          All projects <ArrowUpRight size={19} aria-hidden="true" />
        </Link>
      </div>
      <ProjectSlider titles={featuredProjects.map(({ title }) => title)}>
        {featuredProjects.map((project, index) => (
          <li className={index === 0 ? "project-flagship" : undefined} key={project.id}>
            <ProjectCard project={project} heading="h3" flagship={index === 0} />
          </li>
        ))}
      </ProjectSlider>
    </section>
  );
}

export function ProjectCatalog() {
  return (
    <>
      <ul className="project-grid" aria-label="Portfolio projects" role="list">
        {featuredProjects.map((project, index) => (
          <li className={index === 0 ? "project-flagship" : undefined} key={project.id}>
            <ProjectCard project={project} heading="h2" flagship={index === 0} />
          </li>
        ))}
      </ul>
      <section className="archive-projects" aria-labelledby="archive-title">
        <h2 id="archive-title">More projects</h2>
        {projects.filter((project) => "archived" in project).map((project) => (
          <article key={project.id}>
            <h3><a className="text-link" href={project.url} target="_blank" rel="noreferrer">{project.title} <ArrowUpRight size={17} aria-hidden="true" /></a></h3>
            <p>{project.description}</p>
          </article>
        ))}
      </section>
    </>
  );
}
