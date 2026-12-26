import type { ReactNode } from "react";
import "./portfolio-home.css";

export default function PortfolioShell({ children }: { children: ReactNode }) {
  return (
    <div className="portfolio-home">
      <a className="portfolio-skip-link" href="#main-content">Skip to content</a>
      {children}
    </div>
  );
}
