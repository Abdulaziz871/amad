"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import type { Locale } from "@/i18n/config";
import { scrollToTop } from "./SmoothScroll";

/**
 * Amad × Falak lockup.
 * - dark (default): white marks, for navy backgrounds.
 * - adaptive: white marks in light mode, colour marks in dark mode (for the header, which flips to white).
 */
export function Logo({
  locale,
  dark = true,
  adaptive = false,
}: {
  locale: Locale;
  dark?: boolean;
  adaptive?: boolean;
}) {
  const pathname = usePathname();
  const home = `/${locale}`;

  return (
    <Link
      href={home}
      className="flex items-center gap-3"
      aria-label="امد"
      onClick={(event) => {
        // Already on the home page (possibly scrolled to a section): go back up to the hero.
        if (pathname === home) {
          event.preventDefault();
          if (window.location.hash) window.history.replaceState(null, "", home);
          scrollToTop();
        }
      }}
    >
      {adaptive ? (
        <>
          <LogoMarks white className="flex items-center gap-3 dark:hidden" />
          <LogoMarks white={false} className="hidden items-center gap-3 dark:flex" />
        </>
      ) : (
        <LogoMarks white={dark} className="flex items-center gap-3" />
      )}
    </Link>
  );
}

function LogoMarks({ white, className }: { white: boolean; className: string }) {
  return (
    <span className={className}>
      <Image
        src={white ? "/logos/amad-lockup-white-padded.png" : "/logos/amad-lockup-color-padded.png"}
        alt=""
        width={2643}
        height={1415}
        className="h-11 w-auto shrink-0 sm:h-12"
        priority
        unoptimized
      />
      <span className={`h-6 w-px ${white ? "bg-white/20" : "bg-ink/15"}`} aria-hidden />
      <Image
        src={white ? "/logos/partners/falak-white.png" : "/logos/partners/falak-black.png"}
        alt="فلك القابضة"
        width={470}
        height={237}
        className="h-6 w-auto shrink-0 object-contain"
        unoptimized
      />
    </span>
  );
}
