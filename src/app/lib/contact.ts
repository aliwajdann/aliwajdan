const email = "aliwajdan.it@gmail.com";
const phone = "+92 324 0059011";

export const contact = {
  email: {
    label: email,
    link: { href: `mailto:${email}` },
  },
  phone: {
    label: phone,
    link: { href: `tel:${phone.replaceAll(" ", "")}` },
  },
  linkedin: {
    label: "LinkedIn",
    link: {
      href: "https://www.linkedin.com/in/ali-wajdan/",
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": "Ali Wajdan on LinkedIn (opens in a new tab)",
    },
  },
} as const;

export const resume = {
  label: "Download resume",
  link: { href: "/Ali-Wajdan-Resume.pdf", download: true },
} as const;
