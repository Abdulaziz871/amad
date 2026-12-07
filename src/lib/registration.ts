import { useSyncExternalStore } from "react";
import type { ProgramSummary } from "@/lib/content";

export type RegistrationState = "open" | "soon";

/** Today's date in Saudi time as "YYYY-MM-DD", so the switch happens at midnight in Riyadh. */
function riyadhToday(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Riyadh" }).format(new Date());
}

const noop = () => () => {};

/** Today's date on the client; null while rendering on the server (the pages are static, so a build-time date would go stale). */
export function useToday(): string | null {
  return useSyncExternalStore(noop, riyadhToday, () => null);
}

export function registrationState(program: ProgramSummary, today: string): RegistrationState | null {
  if (program.access !== "open") return null;
  const opens = program.registration?.opens;
  return opens && today < opens ? "soon" : "open";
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
