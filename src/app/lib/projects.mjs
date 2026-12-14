// @ts-check

/**
 * @typedef {object} Project
 * @property {string} id
 * @property {string} title
 * @property {string} [displayTitle]
 * @property {string} description
 * @property {readonly string[]} tags
 * @property {`https://${string}`} url
 * @property {string} [imageSlug]
 * @property {string} imageAlt
 */

/** @satisfies {readonly Project[]} */
export const projects = /** @type {const} */ ([
  {
    id: "mellme",
    title: "Mellome",
    displayTitle: "mellme",
    description: "A Shopify store I built on my own, from Figma design to working site.",
    tags: ["Shopify", "Figma"],
    url: "https://mellome.com",
    imageSlug: "mellome",
    imageAlt: "Mellome Shopify store home page",
  },
  {
    id: "leder-klaus",
    title: "Leder Klaus",
    displayTitle: "leder-klaus",
    description: "Conversion work: a cleaner interface, global font sizing and one-click sample ordering.",
    tags: ["Conversion optimization", "Interface design"],
    url: "https://leder-klaus.de",
    imageAlt: "Leder Klaus leather store home page",
  },
  {
    id: "zellm",
    title: "Zellm",
    description: "My own Next.js store, with a custom admin dashboard on Firebase.",
    tags: ["Next.js", "Firebase"],
    url: "https://zellm.shop",
    imageAlt: "Zellm jewelry store home page",
  },
  {
    id: "selltrack",
    title: "SellTrack",
    description: "A full-stack app built with React, Node, Express and Postgres.",
    tags: ["React", "Node", "Express", "Postgres"],
    url: "https://sell-track.vercel.app",
    imageAlt: "SellTrack order management home page",
  },
]);

/** @typedef {(typeof projects)[number]["id"]} ProjectId */

/**
 * @param {Project} project
 * @param {"desktop" | "mobile"} device
 */
export function projectImagePath(project, device) {
  return `/projects/${project.imageSlug ?? project.id}-${device}.webp`;
}
