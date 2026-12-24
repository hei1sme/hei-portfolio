import type { Metadata, Viewport } from "next";
import { Manrope, Pixelify_Sans } from "next/font/google";
import "./globals.css";
import "./concepts/garden/garden.css";
import "./portfolio.css";
import "./components/portfolio/intro.css";
import "./portfolio-retro.css";
import "./components/demos/demos.css";
import SiteShell from "./components/SiteShell";
import { siteUrl } from "../lib/site";
import { introBootstrap } from "../lib/intro";

const manrope = Manrope({ subsets: ["latin", "vietnamese"], variable: "--garden-font", display: "swap" });
const terminalDisplay = Pixelify_Sans({ subsets: ["latin"], display: "swap", variable: "--terminal-display" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Le Nguyen Gia Hung — AI research & things in motion", template: "%s — hei" },
  description: "AI undergraduate researcher at FPT University. Explainable AI, computer vision and time-series forecasting. Publications, projects and research by Le Nguyen Gia Hung.",
  authors: [{ name: "Le Nguyen Gia Hung" }],
  openGraph: { title: "Le Nguyen Gia Hung — AI research & things in motion", description: "Explainable AI, computer vision and time-series forecasting. Papers, case studies and small demos you can try.", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#101c37" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // The pre-paint welcome deliberately adds data attributes to this root.
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: introBootstrap }} /></head>
      <body className={`${manrope.variable} ${terminalDisplay.variable} ${manrope.className}`}>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
