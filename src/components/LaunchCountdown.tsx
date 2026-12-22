"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { CalendarDays } from "lucide-react";
import { Button } from "./Button";
import { CountdownTiles, splitDuration } from "./Countdown";
import { PatternCross, PatternFan } from "./ui/brand-patterns";
import { LAUNCH_AT, useNow } from "@/lib/registration";
import type { SiteContent } from "@/lib/content";

const SEEN_KEY = "amad-launch-intro-seen";
const launchSeconds = Date.parse(LAUNCH_AT) / 1000;

function alreadySeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

/** Full-screen countdown shown on entering the home page before launch, once per browsing session. */
export function LaunchIntro({ content }: { content: SiteContent }) {
  const now = useNow();
  if (now === null) return null;
  return <LaunchIntroScreen content={content} secondsLeft={launchSeconds - now} />;
}

function LaunchIntroScreen({ content, secondsLeft }: { content: SiteContent; secondsLeft: number }) {
  const [open, setOpen] = useState(() => secondsLeft > 0 && !alreadySeen());
  const buttonRef = useRef<HTMLButtonElement>(null);
  const launched = secondsLeft <= 0;

  const close = () => {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Private mode: the intro simply shows again next time.
    }
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    buttonRef.current?.focus({ preventScroll: true });
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  // Whoever is watching when it reaches zero sees the launch message, then the site.
  useEffect(() => {
    if (!open || !launched) return;
    const id = window.setTimeout(() => setOpen(false), 3500);
    return () => window.clearTimeout(id);
  }, [open, launched]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="launch-title"
          data-lenis-prevent
          className="fixed inset-0 z-[900] overflow-y-auto overflow-x-hidden bg-ink text-white"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
            // The button is the only control here, so keep keyboard focus on it.
            if (e.key === "Tab") e.preventDefault();
          }}
        >
          <div className="section-glow section-glow--dark" aria-hidden />
          <PatternCross className="pointer-events-none absolute -start-10 bottom-10 h-52 w-52 text-copper opacity-20 sm:h-80 sm:w-80" />
          <PatternFan className="pointer-events-none absolute -end-8 top-8 h-44 w-44 rotate-6 text-accent opacity-20 sm:h-72 sm:w-72" />

          <div className="relative mx-auto flex min-h-full max-w-4xl flex-col items-center justify-center gap-8 px-5 py-10 text-center sm:gap-10">
            <Image
              src="/logos/amad-lockup-white-padded.png"
              alt={content.brandName}
              width={2643}
              height={1415}
              unoptimized
              className="h-16 w-auto sm:h-20"
            />
            <div>
              <h2 id="launch-title" className="text-3xl font-extrabold leading-tight sm:text-5xl">
                {launched ? content.launch.launched : content.launch.title}
              </h2>
              {!launched && (
                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">{content.launch.subtitle}</p>
              )}
            </div>

            <CountdownTiles secondsLeft={secondsLeft} units={content.countdownUnits} size="lg" />

            <p className="flex items-center gap-2 text-lg font-bold text-copper-light sm:text-xl">
              <CalendarDays className="h-5 w-5" aria-hidden />
              {content.launch.date}
            </p>
            <Button ref={buttonRef} type="button" variant="light" onClick={close} className="px-8 py-3.5 sm:text-base">
              {content.launch.enter}
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** The countdown line that stays in the hero after the intro is closed, until launch. */
export function HeroCountdown({ content }: { content: SiteContent }) {
  const now = useNow();
  if (now === null || now >= launchSeconds) return null;
  const { days, hours, minutes, seconds } = splitDuration(launchSeconds - now);
  const clock = [hours, minutes, seconds].map((n) => String(n).padStart(2, "0")).join(":");

  return (
    <p className="mb-5 inline-flex items-center gap-2.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/10 dark:bg-surface">
      <span className="text-white/75">{content.launch.heroLabel}</span>
      {days > 0 && (
        <span className="tabular-nums">
          {days} {content.countdownUnits.days}
        </span>
      )}
      <span dir="ltr" className="tabular-nums text-copper-light">
        {clock}
      </span>
    </p>
  );
}
