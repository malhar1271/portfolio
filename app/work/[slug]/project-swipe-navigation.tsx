"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type ProjectSwipeNavigationProps = {
  previousHref: string;
  previousTitle: string;
  nextHref: string;
  nextTitle: string;
};

export function ProjectSwipeNavigation({
  previousHref,
  previousTitle,
  nextHref,
  nextTitle,
}: ProjectSwipeNavigationProps) {
  const router = useRouter();

  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let tracking = false;

    function onTouchStart(event: TouchEvent) {
      if (event.touches.length !== 1) {
        tracking = false;
        return;
      }
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
      tracking = true;
    }

    function onTouchEnd(event: TouchEvent) {
      if (!tracking) return;
      tracking = false;
      if (event.changedTouches.length !== 1) return;

      const deltaX = event.changedTouches[0].clientX - startX;
      const deltaY = event.changedTouches[0].clientY - startY;
      if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY) * 1.2) return;

      router.push(deltaX < 0 ? nextHref : previousHref);
    }

    function onTouchCancel() {
      tracking = false;
    }

    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchCancel, { passive: true });

    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchCancel);
    };
  }, [nextHref, previousHref, router]);

  return (
    <nav className="project-navigation" aria-label="Project navigation">
      <Link className="project-edge-link project-edge-link-previous" href={previousHref} aria-label={`Previous project: ${previousTitle}`}>
        <svg className="project-edge-chevron" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m15 4-8 8 8 8" />
        </svg>
      </Link>
      <Link className="project-edge-link project-edge-link-next" href={nextHref} aria-label={`Next project: ${nextTitle}`}>
        <svg className="project-edge-chevron" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m9 4 8 8-8 8" />
        </svg>
      </Link>
    </nav>
  );
}
