"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { CalendarDays, FileBadge, Lightbulb, MapPin, Rocket, Trophy, type LucideIcon } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { CityLandmarks } from "./CityLandmarks";
import { alifClip } from "./Countdown";
import { PatternCross, PatternFan } from "./ui/brand-patterns";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/lib/content";

const AUTOPLAY_MS = 5000;
const ease = [0.21, 0.47, 0.32, 0.98] as const;

const icons: LucideIcon[] = [Rocket, MapPin, Lightbulb, FileBadge, Trophy];
const violet = "bg-[#6f68c4]";
const fills = [violet, "bg-copper", "bg-ink dark:bg-[#24477a]", violet, "bg-copper"];
// On the navy panel the navy stage switches to a lighter blue so its alif stays visible.
const panelFills = [violet, "bg-copper", "bg-[#24477a]", violet, "bg-copper"];

/** The journey as a row of Alinma alifs, one per stage; choosing one opens its details in the panel below. */
export function JourneySteps({ content }: { content: SiteContent }) {
  const milestones = content.journey.milestones;
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.4 });
  const entered = useInView(ref, { amount: 0.2, once: true });
  const reduceMotion = useReducedMotion();
  const current = milestones[active];
  const CurrentIcon = icons[active % icons.length];

  useEffect(() => {
    if (!autoplay || !visible || reduceMotion) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % milestones.length), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [autoplay, visible, reduceMotion, milestones.length]);

  return (
    <section id="journey" className="relative scroll-mt-24 overflow-hidden py-12 sm:py-16">
      <div className="section-glow section-glow--light" aria-hidden />
      <PatternFan className="pointer-events-none absolute start-6 top-8 h-10 w-10 rotate-6 text-accent opacity-[0.2] sm:h-14 sm:w-14" />
      <PatternCross className="pointer-events-none absolute bottom-6 end-6 h-11 w-11 rotate-6 text-fg opacity-[0.15] sm:h-16 sm:w-16" />

      <div className="container-amad relative">
        <Reveal>
          <SectionHeading title={content.journey.title} highlight={content.brandName} align="center" />
        </Reveal>

        <div ref={ref} className="mx-auto mt-10 max-w-5xl">
          <div className="grid grid-cols-5 justify-items-center gap-2 sm:gap-5">
            {milestones.map((milestone, i) => {
              const Icon = icons[i % icons.length];
              const selected = i === active;
              const reached = i <= active;
              return (
                <button
                  key={milestone.title}
                  type="button"
                  aria-pressed={selected}
                  aria-label={`${milestone.title}، ${milestone.timing}`}
                  onClick={() => {
                    setAutoplay(false);
                    setActive(i);
                  }}
                  className="group w-full max-w-[7.5rem] rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
                >
                  <motion.span
                    className={cn("relative block aspect-[470/1086] w-full origin-bottom overflow-hidden bg-fg/10 transition-transform duration-300 group-hover:-translate-y-1.5", alifClip)}
                    initial={false}
                    animate={{ scaleY: entered || reduceMotion ? 1 : 0 }}
                    transition={{ duration: 0.7, delay: i * 0.12, ease }}
                  >
                    <motion.span
                      className={cn("absolute inset-0 origin-bottom", fills[i % fills.length])}
                      initial={false}
                      animate={{ scaleY: reached ? 1 : 0, opacity: selected ? 1 : 0.45 }}
                      transition={{ duration: reduceMotion ? 0 : 0.6, ease }}
                    />
                    <span
                      className={cn(
                        "absolute inset-0 flex flex-col items-center justify-center gap-2 transition-colors duration-300",
                        selected ? "text-white" : "text-fg/70"
                      )}
                    >
                      <Icon className="h-6 w-6 sm:h-10 sm:w-10" strokeWidth={1.6} aria-hidden />
                      <span className="font-display text-lg font-extrabold tabular-nums sm:text-3xl">{i + 1}</span>
                    </span>
                  </motion.span>
                </button>
              );
            })}
          </div>

          {/* Stage names sit under their alif where there is room; on phones the panel below names the stage. */}
          <div className="mt-4 hidden grid-cols-5 gap-5 text-center sm:grid" aria-hidden>
            {milestones.map((milestone, i) => (
              <div key={milestone.title} className={cn("transition-opacity duration-300", i === active ? "opacity-100" : "opacity-70")}>
                <p className="text-sm font-bold leading-snug text-fg lg:text-base">{milestone.title}</p>
                <p className="mt-1 text-xs text-brown lg:text-sm">{milestone.timing}</p>
              </div>
            ))}
          </div>

          {/* The minimum height fits the tallest stage (the three cities), so switching stages doesn't move the page. */}
          <div className="relative mt-8">
            {/* Points at the chosen alif. */}
            <motion.span
              className="absolute -top-2 h-5 w-5 -translate-x-1/2 rotate-45 rounded-[4px] bg-ink rtl:translate-x-1/2 dark:bg-surface"
              initial={false}
              animate={{ insetInlineStart: `${((active + 0.5) / milestones.length) * 100}%` }}
              transition={{ duration: reduceMotion ? 0 : 0.5, ease }}
              aria-hidden
            />
            <div className="relative flex min-h-[27rem] items-center overflow-hidden rounded-3xl bg-ink p-5 text-white shadow-[0_30px_60px_-35px_rgba(12,35,65,0.7)] sm:min-h-[18rem] sm:p-8 lg:px-12 dark:bg-surface">
              <div className="section-glow section-glow--dark" aria-hidden />
              <PatternCross className="pointer-events-none absolute -bottom-10 -end-8 h-40 w-40 text-white opacity-[0.06] sm:h-56 sm:w-56" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  className={cn(
                    "relative flex w-full flex-col items-center gap-6 text-center sm:flex-row sm:gap-8 sm:text-start",
                    current.places && "sm:flex-col sm:text-center lg:flex-row lg:gap-10 lg:text-start"
                  )}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: reduceMotion ? 0 : 0.3, ease }}
                >
                  <span
                    className={cn(
                      "aspect-[470/1086] w-20 shrink-0 items-center justify-center sm:w-24",
                      current.places ? "hidden lg:flex" : "flex",
                      alifClip,
                      panelFills[active % panelFills.length]
                    )}
                    aria-hidden
                  >
                    <CurrentIcon className="h-10 w-10 sm:h-12 sm:w-12" strokeWidth={1.5} />
                  </span>
                  <div className={cn("min-w-0", current.places && "lg:w-64 lg:shrink-0")}>
                    <h3 className="text-2xl font-extrabold leading-snug sm:text-3xl">{current.title}</h3>
                    <p className="mt-3 inline-flex items-center gap-2 text-base font-bold text-copper-light sm:text-lg">
                      <CalendarDays className="h-5 w-5" aria-hidden />
                      {current.timing}
                    </p>
                    {current.description && (
                      <p className="mt-3 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">{current.description}</p>
                    )}
                  </div>
                  {current.places && <CityLandmarks places={current.places} active />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-lg font-bold text-fg sm:text-xl">{content.journey.tagline}</p>
      </div>
    </section>
  );
}
