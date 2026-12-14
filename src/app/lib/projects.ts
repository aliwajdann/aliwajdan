import type { StaticImageData } from "next/image";

export type Project = {
  id: string;
  title: string;
  displayTitle?: string;
  description: string;
  tags: readonly string[];
  url: `https://${string}`;
  screenshot?: StaticImageData;
};

export const projects = [
  {
    id: "mellme",
    title: "Mellome",
    displayTitle: "mellme",
    description: "A Shopify store I built on my own, from Figma design to working site.",
    tags: ["Shopify", "Figma"],
    url: "https://mellome.com",
  },
  {
    id: "leder-klaus",
    title: "Leder Klaus",
    displayTitle: "leder-klaus",
    description: "Conversion work: a cleaner interface, global font sizing and one-click sample ordering.",
    tags: ["Conversion optimization", "Interface design"],
    url: "https://leder-klaus.de",
  },
  {
    id: "zellm",
    title: "Zellm",
    description: "My own Next.js store, with a custom admin dashboard on Firebase.",
    tags: ["Next.js", "Firebase"],
    url: "https://zellm.shop",
  },
  {
    id: "selltrack",
    title: "SellTrack",
    description: "A full-stack app built with React, Node, Express and Postgres.",
    tags: ["React", "Node", "Express", "Postgres"],
    url: "https://sell-track.vercel.app",
  },
] as const satisfies readonly Project[];

export type ProjectId = (typeof projects)[number]["id"];
