// @ts-check

/**
 * @typedef {object} Project
 * @property {string} id
 * @property {string} title
 * @property {"shopify" | "custom"} category
 * @property {string} role
 * @property {string} description
 * @property {readonly string[]} tags
 * @property {string} color
 * @property {`https://${string}`} url
 * @property {`/${string}`} [caseStudy]
 * @property {string} screenshotAlt
 * @property {number} [captureRevision]
 * @property {boolean} [archived]
 */

/** @satisfies {Project} */
export const zellm = /** @type {const} */ ({
  id: "zellm",
  title: "Zellm",
  category: "custom",
  role: "Full-Stack Developer & Founder",
  description: "I built my jewelry brand’s storefront and the dashboard behind it, from shopping and checkout to managing collections, products, and orders.",
  tags: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase", "Firestore"],
  color: "#d9ccbf",
  url: "https://zellm.shop/",
  caseStudy: "/work/zellm",
  captureRevision: 2,
  screenshotAlt: "Zellm jewelry storefront with editorial jewelry photography and shopping navigation",
});

/** @satisfies {readonly Project[]} */
export const featuredProjects = /** @type {const} */ ([
  zellm,
  {
    id: "mellome",
    title: "Mellome",
    category: "shopify",
    role: "Shopify Developer",
    description: "Built a responsive Shopify storefront from Figma designs, with custom sections the team can edit.",
    tags: ["Shopify", "Liquid", "Figma to code"],
    color: "#dcc9ed",
    url: "https://mellome.com/",
    screenshotAlt: "Mellome supplement storefront with its Focused Calm campaign",
  },
  {
    id: "frula",
    title: "Frula Beauty",
    category: "shopify",
    role: "Shopify Developer",
    description: "Translated Figma designs into selected responsive Shopify pages and custom frontend sections.",
    tags: ["Shopify", "Liquid", "Figma to code"],
    color: "#f1d0d9",
    url: "https://www.frulabeauty.com/",
    screenshotAlt: "Frula Beauty storefront with colorful skincare packaging",
  },
  {
    id: "leder-klaus",
    title: "Leder Klaus",
    category: "shopify",
    role: "Shopify Developer",
    description: "Refined the storefront’s navigation and typography, and made it easier for shoppers to order leather samples.",
    tags: ["Shopify", "Storefront UX", "CRO"],
    color: "#dfcaae",
    url: "https://leder-klaus.de/",
    screenshotAlt: "Leder Klaus storefront showing a selection of leather products",
  },
  {
    id: "tudae",
    title: "Tudae Beauty",
    category: "shopify",
    role: "Shopify Developer",
    description: "Developed the responsive “Class Is in Session” Shopify landing page from Figma.",
    tags: ["Shopify", "Landing page", "Figma to code"],
    color: "#dbd6fc",
    url: "https://tudaebeauty.com/pages/class-is-in-session",
    screenshotAlt: "Tudae Beauty’s Class Is in Session Shopify landing page",
  },
]);

/** @satisfies {readonly Project[]} */
export const projects = /** @type {const} */ ([
  ...featuredProjects,
  {
    id: "selltrack",
    title: "SellTrack",
    category: "custom",
    role: "Full-Stack Developer",
    description: "Built an order management app with React, Node.js, Express, and Postgres.",
    tags: ["React", "Node.js", "Postgres"],
    color: "#d5dedf",
    url: "https://sell-track.vercel.app",
    screenshotAlt: "SellTrack order management home page",
    archived: true,
  },
  {
    id: "pora-and-co",
    title: "Pora & Co",
    category: "shopify",
    role: "Shopify Developer",
    description: "Developed responsive Shopify components and custom sections with Liquid and Metaobjects.",
    tags: ["Shopify", "Liquid", "Metaobjects"],
    color: "#ead6ca",
    url: "https://poraenco.nl/",
    screenshotAlt: "Pora & Co Shopify storefront",
    archived: true,
  },
]);

/**
 * @param {Project} project
 * @param {"desktop" | "mobile" | "full"} device
 */
export function projectImagePath(project, device) {
  return project.archived
    ? `/projects/${project.id}-${device}.webp`
    : `/projects/${project.id}/${device}${project.captureRevision ? `-v${project.captureRevision}` : ""}.webp`;
}

export const captureViewports = {
  desktop: { width: 1440, height: 1000 },
  mobile: { width: 390, height: 844 },
};
