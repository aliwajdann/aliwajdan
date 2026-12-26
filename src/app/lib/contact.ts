const email = "aliwajdan@gmail.com";

export const contact = {
  email: { label: email, link: { href: `mailto:${email}` } },
  linkedin: { label: "LinkedIn", link: { href: "https://www.linkedin.com/in/ali-wajdan/", target: "_blank", rel: "noopener noreferrer" } },
  github: { label: "GitHub", link: { href: "https://github.com/AliwajdanIT", target: "_blank", rel: "noopener noreferrer" } },
  instagram: { label: "Instagram", link: { href: "https://www.instagram.com/byalidev/", target: "_blank", rel: "noopener noreferrer" } },
} as const;

export const resume = {
  label: "Download résumé",
  link: { href: "/Ali-Wajdan-Resume.pdf", download: true },
} as const;
