import { useSyncExternalStore } from "react";
import type { ProgramSummary } from "@/lib/content";

export type RegistrationState = "soon" | "open" | "closed";

/** The official launch moment, in Saudi time. The countdowns disappear on their own once it passes. */
export const LAUNCH_AT = "2027-01-03T00:00:00+03:00";

const riyadhDay = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Riyadh" });

function subscribeToClock(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}

const nowInSeconds = () => Math.floor(Date.now() / 1000);
const riyadhToday = () => riyadhDay.format(new Date());
const unknown = () => null;

/** Current time in whole seconds, ticking; null while rendering on the server (the pages are static, so a build-time clock would go stale). */
export function useNow(): number | null {
  return useSyncExternalStore(subscribeToClock, nowInSeconds, unknown);
}

/** Today's date in Saudi time as "YYYY-MM-DD", so registration switches at midnight in Riyadh, even on a page left open. */
export function useToday(): string | null {
  return useSyncExternalStore(subscribeToClock, riyadhToday, unknown);
}

/** The first moment of a "YYYY-MM-DD" day in Saudi time. */
export function startOfDay(date: string): string {
  return `${date}T00:00:00+03:00`;
}

export function registrationState(program: ProgramSummary, today: string): RegistrationState | null {
  if (program.access !== "open") return null;
  const { opens, closes } = program.registration ?? {};
  if (opens && today < opens) return "soon";
  if (closes && today > closes) return "closed";
  return "open";
}

/** "13 ديسمبر" / "Dec 13" — Gregorian calendar and Latin digits in both languages. */
export function formatDay(date: string, locale: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-US", {
    day: "numeric",
    month: locale === "ar" ? "long" : "short",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}
