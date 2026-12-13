import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Splash } from "@/components/layout/Splash";
import { siteConfig } from "@/config/site";
import { SITE_NAME } from "@/lib/metadata";
import "./globals.css";

// Inter (SIL OFL 1.1), latin variable subset, self-hosted.
const inter = localFont({ src: "../fonts/inter-latin-var.woff2", variable: "--font-inter", display: "swap", weight: "100 900" });

export const metadata: Metadata = {
  title: SITE_NAME,
  metadataBase: siteConfig.origin ? new URL(siteConfig.origin) : undefined,
  robots: siteConfig.production ? undefined : { index: false, follow: false },
  icons: { icon: "/brand/logo-icon-favicon.png" },
};

export const viewport: Viewport = { themeColor: "#05272d" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-ZA" className={inter.variable} data-scroll-behavior="smooth">
      <body>
        <Splash />
        {children}
      </body>
    </html>
  );
}
