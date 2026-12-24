import { existsSync } from "node:fs";
import { join } from "node:path";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getImageProps } from "next/image";
import Link from "next/link";
import { featuredProjects, projectCaptureSize, projectCategories, projectImagePath, projects, type Project } from "@/app/lib/projects.mjs";
import ProjectSlider from "@/components/ProjectSlider";

export function ProjectPreview({ project, sizes, full = false }: { project: Project; sizes: string; full?: boolean }) {
  const desktop = projectImagePath(project, "desktop");
  const mobile = projectImagePath(project, "mobile");
  if (!existsSync(join(process.cwd(), "public", desktop))) {
    return full ? null : <div className="project-screenshot" aria-hidden="true" />;
  }

  const alt = project.screenshotAlt ?? `${project.title} storefront`;
  const desktopSize = projectCaptureSize(project, "desktop");
  const mobileSize = projectCaptureSize(project, "mobile");
  const { props: desktopImage } = getImageProps({
    src: desktop, alt, ...desktopSize,
    sizes,
  });
  const mobileImage = full && existsSync(join(process.cwd(), "public", mobile))
    ? getImageProps({ src: mobile, alt, ...mobileSize, sizes: "(max-width: 360px) 90vw, 320px" }).props
    : null;

  return (
    <picture className={full ? "project-screenshot-full" : "project-screenshot"}>
      {mobileImage && <source media="(max-width: 767px)" srcSet={mobileImage.srcSet} sizes={mobileImage.sizes} {...mobileSize} />}
      <img {...desktopImage} alt={alt} draggable={false} />
    </picture>
  );
}

function ProjectCard({ project, heading: Heading }: { project: Project; heading: "h2" | "h3" }) {
  const { id, title, category, description, url, caseStudy } = project;
  const sizes = Heading === "h2"
    ? "(max-width: 519px) 90vw, (max-width: 919px) 42vw, (max-width: 1440px) 28vw, 400px"
    : "(max-width: 767px) 83vw, (max-width: 1440px) 28vw, 400px";

  return (
    <article className={`project-card project-${id}`} aria-labelledby={`${id}-title`}>
      <ProjectPreview project={project} sizes={sizes} />
      <div className="project-card-heading">
        <p className="project-category">{projectCategories[category]}</p>
        <Heading id={`${id}-title`}>{title}</Heading>
      </div>
      <p className="project-description">{description}</p>
      <div className="project-card-actions">
        <a className="project-action" href={url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${title} (opens in a new tab)`}>
          Visit {title} <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        {caseStudy && (
          <Link className="project-action" href={caseStudy} aria-label={`Case study for ${title}`}>
            Case study <ArrowRight size={16} aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="portfolio-projects" aria-labelledby="featured-projects-title">
      <div className="project-section-heading">
        <h2 id="featured-projects-title" className="portfolio-title">Selected work</h2>
        <Link className="portfolio-button portfolio-button-light" href="/projects">
          View all projects <ArrowRight size={20} aria-hidden="true" />
        </Link>
      </div>
      <ProjectSlider titles={featuredProjects.map(({ title }) => title)}>
        {featuredProjects.map((project) => <li key={project.id}><ProjectCard project={project} heading="h3" /></li>)}
      </ProjectSlider>
    </section>
  );
}

export function ProjectCatalog() {
  return (
    <ul className="project-grid project-catalog-grid" aria-label="Portfolio projects" role="list">
      {projects.map((project) => <li key={project.id}><ProjectCard project={project} heading="h2" /></li>)}
    </ul>
  );
}
