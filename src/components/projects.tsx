import Image, { type StaticImageData } from "next/image";

const projects: {
  id: string;
  title: string;
  copy: string;
  screenshot?: StaticImageData;
}[] = [
  {
    id: "mellme",
    title: "mellme",
    copy: "A Shopify store I built on my own, from Figma design to working site.",
  },
  {
    id: "leder-klaus",
    title: "leder-klaus",
    copy: "Conversion work: a cleaner interface, global font sizing and one-click sample ordering.",
  },
  {
    id: "zellm",
    title: "Zellm",
    copy: "My own Next.js store, with a custom admin dashboard on Firebase.",
  },
  {
    id: "selltrack",
    title: "SellTrack",
    copy: "A full-stack app built with React, Node, Express and Postgres.",
  },
];

function StorePlaceholder({ title }: { title: string }) {
  return (
    <div className="store-placeholder" aria-hidden="true">
      <div className="store-navigation"><span>{title}</span><span>Shop</span></div>
      <div className="store-banner">{title}</div>
      <div className="store-products"><span /><span /><span /></div>
    </div>
  );
}

function DashboardPlaceholder() {
  return (
    <div className="dashboard-placeholder" aria-hidden="true">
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
      {projects.map(({ id, title, copy, screenshot }) => (
        <section key={id} className={`project-scene project-${id}`} aria-labelledby={`${id}-title`} data-project>
          <h2 id={`${id}-title`} data-reveal>{title}</h2>
          <div className="project-layout">
            <p>{copy}</p>
            <div className="project-preview" data-project-card>
              <div className="preview-toolbar" aria-hidden="true"><span /><span /><span /></div>
              {screenshot ? (
                <div className="project-screenshot">
                  <Image src={screenshot} alt={`${title} screenshot`} fill sizes="(max-width: 959px) 90vw, calc(45vw + 88px)" />
                </div>
              ) : id === "selltrack" ? <DashboardPlaceholder /> : <StorePlaceholder title={title} />}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
