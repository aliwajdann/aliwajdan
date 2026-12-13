import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "100 900",
  variable: "--font-body",
  display: "swap",
  preload: false,
});

const spaceGrotesk = localFont({
  src: "./fonts/spacegrotesk.woff2",
  weight: "300 700",
  variable: "--font-heading",
  display: "swap",
  preload: false,
});
export const metadata: Metadata = {
  title: "Ali Wajdan | Shopify & Web Developer",
  description: "Ali Wajdan builds Shopify stores, custom websites, and web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        {children}
      </body>
    </html>
  );
}
