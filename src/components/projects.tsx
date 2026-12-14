import { existsSync } from "node:fs";
import { join } from "node:path";
import { getImageProps } from "next/image";
import { projectImagePath, projects, type Project } from "@/app/lib/projects.mjs";

function StorePlaceholder({ title }: { title: string }) {
  return (
    <div className="store-placeholder card-motion-image" aria-hidden="true">
      <div className="store-navigation"><span>{title}</span><span>Shop</span></div>
      <div className="store-banner">{title}</div>
      <div className="store-products"><span /><span /><span /></div>
    </div>
  );
}

function DashboardPlaceholder() {
  return (
    <div className="dashboard-placeholder card-motion-image" aria-hidden="true">
      <div className="dashboard-sidebar">SellTrack</div>
      <div className="dashboard-content">
        <div className="dashboard-summary"><span /><span /><span /></div>
        <div className="dashboard-chart">
          {["35%", "52%", "44%", "68%", "60%", "82%", "74%", "96%"].map((height) => (
            <span key={height} style={{ height }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectPreview({ project, displayTitle }: { project: Project; displayTitle: string }) {
  const desktop = projectImagePath(project, "desktop");
  const mobile = projectImagePath(project, "mobile");
  const hasScreenshots = [desktop, mobile].every((path) => existsSync(join(process.cwd(), "public", path)));

  if (!hasScreenshots) {
    return project.id === "selltrack" ? <DashboardPlaceholder /> : <StorePlaceholder title={displayTitle} />;
  }

  const imageProps = {
    alt: project.imageAlt,
    className: "card-motion-image",
    fill: true,
    loading: "lazy",
    sizes: "(max-width: 959px) 90vw, calc(45vw + 88px)",
  } as const;
  const { props: desktopImage } = getImageProps({ ...imageProps, src: desktop });
  const { props: mobileImage } = getImageProps({ ...imageProps, src: mobile });

  return (
    <picture className="project-screenshot">
      <source media="(max-width: 767px)" srcSet={mobileImage.srcSet} sizes={mobileImage.sizes} />
      <img {...desktopImage} alt={project.imageAlt} draggable={false} />
    </picture>
  );
}

export default function Projects() {
  return (
    <div id="projects">
      {projects.map((project: Project) => {
        const { id, title, displayTitle = title, description, url } = project;

        return (
          <section key={id} className={`project-scene project-${id}`} aria-labelledby={`${id}-title`}>
            <a
              className="project-link"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${title} (opens in a new tab)`}
              draggable={false}
            >
              <h2 id={`${id}-title`}>{displayTitle}</h2>
              <div className="project-layout">
                <p>{description}</p>
                <div className="project-preview card-motion card-shadow">
                  <div className="project-frame">
                    <div className="preview-toolbar" aria-hidden="true"><span /><span /><span /></div>
                    <ProjectPreview project={project} displayTitle={displayTitle} />
                  </div>
                </div>
              </div>
            </a>
          </section>
        );
      })}
    </div>
  );
}
