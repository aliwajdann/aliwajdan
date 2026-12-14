"use client";

import { useEffect } from "react";
import { mountPortfolioMotion } from "@/app/lib/portfolio-motion";

export default function DesktopPortfolioMotion() {
  useEffect(() => {
    const root = document.getElementById("portfolio-home");
    if (root) return mountPortfolioMotion(root);
  }, []);

  return null;
}
