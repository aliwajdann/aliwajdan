import { Plus } from "lucide-react";

export default function Experience() {
  return (
    <details className="portfolio-experience portfolio-disclosure" id="experience">
      <summary>Work experience <Plus size={20} aria-hidden="true" /></summary>
      <ol className="experience-list" role="list">
        <li className="experience-entry">
          <p className="experience-dates">
            <time dateTime="2026-08">August 2026</time> – <time dateTime="2026-11">November 2026</time>
          </p>
          <div>
            <h3>Tab On Tech (Pvt) Ltd</h3>
            <p className="experience-role">Frontend Developer</p>
            <ul className="experience-responsibilities">
              <li>Built custom Shopify themes from Figma designs, using reusable Liquid sections, Metaobjects, and custom fields.</li>
              <li>Implemented storefront interactions with JavaScript, CSS, and AJAX.</li>
            </ul>
          </div>
        </li>
        <li className="experience-entry">
          <p className="experience-dates">
            <time dateTime="2024-10">October 2024</time> – <time dateTime="2025-04">April 2025</time>
          </p>
          <div>
            <h3>Volpea Solutions</h3>
            <p className="experience-role">Frontend Developer</p>
            <ul className="experience-responsibilities">
              <li>Developed and maintained Shopify components and refined responsive interfaces with JavaScript and CSS.</li>
              <li>Used API responses and JSON to render dynamic storefront content.</li>
            </ul>
          </div>
        </li>
      </ol>
    </details>
  );
}
