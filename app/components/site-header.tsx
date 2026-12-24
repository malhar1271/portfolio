"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const currentPath = pathname?.replace(/\/+$/, "") || "/";
  const isActive = (href: string) => {
    const normalizedHref = href.replace(/\/+$/, "") || "/";
    return currentPath === normalizedHref ||
      (normalizedHref !== "/" && currentPath.startsWith(`${normalizedHref}/`));
  };
  const tabClass = (href: string) => `site-tab${isActive(href) ? " is-active" : ""}`;

  return (
    <header className="site-header" aria-label="Site header">
      <Link className={tabClass("/")} href="/" aria-current={isActive("/") ? "page" : undefined}>Malhar | Portfolio</Link>
      <nav className="site-nav" aria-label="Primary navigation">
        <Link className={tabClass("/about")} href="/about" aria-current={isActive("/about") ? "page" : undefined}>About</Link>
        <Link className={tabClass("/work")} href="/work" aria-current={isActive("/work") ? "page" : undefined}>Work</Link>
        <Link className={tabClass("/contact")} href="/contact" aria-current={isActive("/contact") ? "page" : undefined}>Contact</Link>
      </nav>
      <div className="site-links">
        <a className="site-tab" href="https://www.linkedin.com/in/malhar-shirur-b53707285" target="_blank" rel="noreferrer">Linkedin</a>
        <a className="site-tab" href="mailto:shirurmalhar@gmail.com">Email</a>
      </div>
    </header>
  );
}
