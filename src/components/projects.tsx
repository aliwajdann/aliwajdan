import Image from "next/image";
import { projects, type Project } from "@/app/lib/projects";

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

export default function Projects() {
  return (
    <div id="projects">
      {projects.map(({ id, title, displayTitle = title, description, screenshot, url }: Project) => (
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
                  {screenshot ? (
                    <div className="project-screenshot">
                      <Image src={screenshot} alt={`${displayTitle} screenshot`} className="card-motion-image" fill sizes="(max-width: 959px) 90vw, calc(45vw + 88px)" />
                    </div>
                  ) : id === "selltrack" ? <DashboardPlaceholder /> : <StorePlaceholder title={displayTitle} />}
                </div>
              </div>
            </div>
          </a>
        </section>
      ))}
    </div>
  );
}
