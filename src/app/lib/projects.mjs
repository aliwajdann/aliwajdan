// @ts-check

/**
 * @typedef {object} Project
 * @property {string} id
 * @property {string} title
 * @property {keyof typeof projectCategories} category
 * @property {string} description
 * @property {`https://${string}`} url
 * @property {`/${string}`} [caseStudy]
 * @property {string} [screenshotAlt]
 * @property {number} [desktopCaptureHeight]
 */

export const projectCategories = {
  shopify: "Shopify",
  custom: "React / Full-stack",
};

/** @satisfies {Project} */
export const zellm = /** @type {const} */ ({
  id: "zellm",
  title: "Zellm",
  category: "custom",
  description: "Custom full-stack e-commerce platform built with Next.js and Firebase, including a custom admin dashboard.",
  url: "https://zellm.shop",
  caseStudy: "/zellm",
  screenshotAlt: "Zellm jewelry storefront",
});

/** @satisfies {readonly Project[]} */
export const featuredProjects = /** @type {const} */ ([
  zellm,
  {
    id: "mellome",
    title: "Mellome",
    category: "shopify",
    description: "Pixel-perfect Figma-to-Shopify development for a responsive storefront.",
    url: "https://mellome.com",
    screenshotAlt: "Mellome Shopify storefront",
  },
  {
    id: "frula",
    title: "Frula Beauty",
    category: "shopify",
    description: "Figma-to-Shopify development for a responsive beauty storefront.",
    url: "https://www.frulabeauty.com/",
    screenshotAlt: "Frula Beauty Shopify storefront",
    desktopCaptureHeight: 1060,
  },
]);

/** @satisfies {readonly Project[]} */
export const projects = /** @type {const} */ ([
  ...featuredProjects,
  {
    id: "selltrack",
    title: "SellTrack",
    category: "custom",
    description: "Built an order management app with React, Node.js, Express and Postgres.",
    url: "https://sell-track.vercel.app",
    screenshotAlt: "SellTrack order management home page",
  },
  {
    id: "leder-klaus",
    title: "Leder-Klaus",
    category: "shopify",
    description: "Refined the storefront interface and global type sizing, and added one-click sample ordering.",
    url: "https://leder-klaus.de",
    screenshotAlt: "Leder Klaus leather storefront",
  },
  {
    id: "pora-and-co",
    title: "Pora & Co",
    category: "shopify",
    description: "Developed responsive Shopify components and custom sections with Liquid, JavaScript, CSS and Metaobjects.",
    url: "https://poraenco.nl/",
    screenshotAlt: "Pora & Co Shopify storefront",
  },
]);

/** @typedef {(typeof projects)[number]["id"]} ProjectId */

/**
 * @param {Project} project
 * @param {"desktop" | "mobile"} device
 */
export function projectImagePath(project, device) {
  return `/projects/${project.id}-${device}.webp`;
}

/**
 * @param {Project} project
 * @param {"desktop" | "mobile"} device
 */
export function projectCaptureSize(project, device) {
  return device === "desktop"
    ? { width: 1440, height: project.desktopCaptureHeight ?? 900 }
    : { width: 390, height: 844 };
}
