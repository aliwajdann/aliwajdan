import type { Metadata } from "next";
import localFont from "next/font/local";
import { projectImagePath, zellm } from "./lib/projects.mjs";
import "./globals.css";

const anton = localFont({
  src: "./fonts/anton.woff2",
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const instrumentSans = localFont({
  src: "./fonts/instrumentsans.woff2",
  weight: "400 700",
  variable: "--font-text",
  display: "swap",
});

const title = "Ali Wajdan | Creative Web & Shopify Developer";
const description = "Ali Wajdan builds custom websites and Shopify storefronts for ambitious brands. Explore selected e-commerce work or get in touch about your project.";
const socialImage = {
  url: projectImagePath(zellm, "desktop"),
  width: 2160,
  height: 1500,
  alt: "Zellm, a custom jewelry storefront built by Ali Wajdan",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://aliwajdan.vercel.app"),
  title: { default: title, template: "%s | Ali Wajdan" },
  description,
  authors: [{ name: "Ali Wajdan" }],
  creator: "@byalidev",
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Ali Wajdan",
    images: [socialImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${anton.variable} ${instrumentSans.variable}`}>{children}</body>
    </html>
  );
}
