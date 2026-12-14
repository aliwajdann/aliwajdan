import type { Metadata } from "next";
import localFont from "next/font/local";
import { hasLiteHardware } from "./lib/motion";
import "./globals.css";

// CSS handles the media queries. This sets the hardware flag before the first paint.
const detectLiteHardware = `if ((${hasLiteHardware.toString()})(navigator)) document.documentElement.setAttribute("data-lite-hardware", "");`;

const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "400 700",
  variable: "--font-body",
  display: "swap",
  preload: false,
});

const spaceGrotesk = localFont({
  src: "./fonts/spacegrotesk.woff2",
  weight: "600 700",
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: detectLiteHardware }} />
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        {children}
      </body>
    </html>
  );
}
