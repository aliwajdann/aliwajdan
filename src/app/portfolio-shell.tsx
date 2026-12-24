import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./portfolio-home.css";

const anton = localFont({ src: "./fonts/anton.woff2", weight: "400", variable: "--portfolio-display", display: "swap" });
const instrumentSans = localFont({
  src: "./fonts/instrumentsans.woff2",
  weight: "400 700",
  variable: "--portfolio-body",
  display: "swap",
});

export default function PortfolioShell({ children }: { children: ReactNode }) {
  return (
    <div className={`portfolio-home ${anton.variable} ${instrumentSans.variable}`}>
      <a className="portfolio-skip-link" href="#main-content">Skip to content</a>
      {children}
    </div>
  );
}
