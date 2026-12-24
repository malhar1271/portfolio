import type { ReactNode } from "react";
import { SiteHeader } from "./site-header";

export function SitePage({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`site-page ${className}`}>
      <SiteHeader />
      <main className="site-content">{children}</main>
      <footer className="site-footer">Updated October 2026</footer>
    </div>
  );
}
