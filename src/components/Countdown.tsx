"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/lib/content";

export function splitDuration(totalSeconds: number) {
  const s = Math.max(0, totalSeconds);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

const unitOrder = ["days", "hours", "minutes", "seconds"] as const;

// The slanted frame of the Amad alif, as used around the hero photos.
export const alifClip = "[clip-path:polygon(0_14.6%,100%_0,100%_85.4%,0_100%)]";

const tileTones = ["bg-copper", "bg-white/[0.12]", "bg-white/[0.12]", "bg-[#6f68c4]"];

/** Four alif-shaped tiles: days, hours, minutes, seconds. Sits on a dark (ink) background. */
export function CountdownTiles({
  secondsLeft,
  units,
  size = "md",
}: {
  secondsLeft: number;
  units: SiteContent["countdownUnits"];
  size?: "md" | "lg";
}) {
  const reduceMotion = useReducedMotion();
  const parts = splitDuration(secondsLeft);

  return (
    <div role="timer" className="flex justify-center gap-2.5 sm:gap-4">
      {unitOrder.map((unit, i) => {
        const value = String(parts[unit]).padStart(2, "0");
        return (
          <motion.div
            key={unit}
            className="flex flex-col items-center gap-2"
            initial={reduceMotion ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <div
              className={cn(
                "relative flex items-center justify-center overflow-hidden font-display font-extrabold tabular-nums text-white",
                alifClip,
                tileTones[i],
                size === "lg"
                  ? "h-32 w-[4.6rem] text-4xl sm:h-52 sm:w-32 sm:text-6xl lg:h-60 lg:w-36 lg:text-7xl"
                  : "h-24 w-16 text-3xl sm:h-32 sm:w-20 sm:text-4xl"
              )}
            >
              <AnimatePresence initial={false}>
                <motion.span
                  key={value}
                  className="absolute"
                  initial={reduceMotion ? false : { y: "-90%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={reduceMotion ? { opacity: 0, transition: { duration: 0 } } : { y: "90%", opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  {value}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className={cn("font-medium text-white/75", size === "lg" ? "text-sm sm:text-base" : "text-xs sm:text-sm")}>
              {units[unit]}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
