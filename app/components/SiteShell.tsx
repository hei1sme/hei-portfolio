"use client";

import { usePathname } from "next/navigation";
import PortfolioChrome from "./portfolio/PortfolioChrome";
import PortfolioCursor from "./portfolio/PortfolioCursor";
import PortfolioIntro from "./portfolio/PortfolioIntro";
import PortfolioInteractions from "./portfolio/PortfolioInteractions";
import PortfolioMotion from "./portfolio/PortfolioMotion";
import PortfolioReveal from "./portfolio/PortfolioReveal";
import PageErrorBoundary from "./portfolio/PageErrorBoundary";
import PortfolioCommand from "./portfolio/PortfolioCommand";

export default function SiteShell({ children: page }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const children = <PageErrorBoundary>{page}</PageErrorBoundary>;
  const isConcept =
    pathname === "/concepts" || pathname.startsWith("/concepts/");
  if (isConcept) return children;
  return <PortfolioMotion><PortfolioInteractions />{pathname === "/" ? <><PortfolioIntro />{children}</> : <PortfolioChrome>{children}</PortfolioChrome>}<PortfolioCommand />
      <PortfolioReveal /><PortfolioCursor /></PortfolioMotion>;
}
