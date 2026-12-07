"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

let lenisInstance: Lenis | null = null;

/** Scrolls the page back to the top, through Lenis when it is running so it doesn't pull the page back down. */
export function scrollToTop({ immediate = false }: { immediate?: boolean } = {}) {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { immediate, force: true });
  } else {
    window.scrollTo({ top: 0, behavior: immediate ? "instant" : "smooth" });
  }
}

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: { offset: -80 },
    });
    lenisInstance = lenis;

    function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }
    let frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      if (lenisInstance === lenis) lenisInstance = null;
    };
  }, []);

  // A new page opens at its top. Lenis otherwise keeps the previous page's scroll position,
  // so a link from halfway down the home page used to land halfway down the next page.
  useEffect(() => {
    if (window.location.hash) return;
    lenisInstance?.resize();
    scrollToTop({ immediate: true });
  }, [pathname]);

  return null;
}
