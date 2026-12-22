"use client";

import Image from "next/image";
import { ArrowUpLeft, Lock } from "lucide-react";
import { ButtonLink } from "./Button";
import { CountdownTiles } from "./Countdown";
import { Reveal } from "./Reveal";
import { PatternCross, PatternFan } from "./ui/brand-patterns";
import { INTEREST_FORM_URL } from "@/lib/links";
import { formatDay, startOfDay, useNow } from "@/lib/registration";
import type { Locale } from "@/i18n/config";
import type { ProgramSummary, SiteContent } from "@/lib/content";

/** Takes the application form's place before registration opens and after it closes. */
export function RegistrationGate({
  locale,
  content,
  program,
  state,
  image,
}: {
  locale: Locale;
  content: SiteContent;
  program: ProgramSummary;
  state: "soon" | "closed";
  image?: string | null;
}) {
  const now = useNow();
  const labels = content.registrationGate;
  const opens = program.registration?.opens;
  const soon = state === "soon" && opens;

  return (
    <Reveal className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-ink px-5 py-12 text-center text-white sm:px-12 sm:py-14">
      <div className="section-glow section-glow--dark" aria-hidden />
      <PatternFan className="pointer-events-none absolute -end-4 -top-4 h-28 w-28 rotate-6 text-accent opacity-20 sm:h-40 sm:w-40" />
      <PatternCross className="pointer-events-none absolute -bottom-6 -start-6 h-28 w-28 text-copper opacity-20 sm:h-40 sm:w-40" />
      <div className="relative flex items-center justify-center gap-12">
      <div className="flex min-w-0 flex-col items-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-copper-light">
          <Lock className="h-7 w-7" aria-hidden />
        </span>
        <p className="mt-5 text-sm font-semibold text-white/75">{program.title}</p>
        <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">
          {soon ? labels.soonTitle.replace("{date}", formatDay(opens, locale)) : labels.closedTitle}
        </h2>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
          {soon ? labels.soonBody : labels.closedBody}
        </p>
        {soon && now !== null && (
          <div className="mt-8">
            <CountdownTiles secondsLeft={Date.parse(startOfDay(opens)) / 1000 - now} units={content.countdownUnits} />
          </div>
        )}
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a
            href={INTEREST_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-copper-light px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-[#ff9275] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-light"
          >
            {labels.notify}
            <ArrowUpLeft className="h-4 w-4 ltr:-scale-x-100" aria-hidden />
          </a>
          <ButtonLink href={`/${locale}#programs`} variant="secondary" className="!border-white/25 !text-white hover:!bg-white/10">
            {labels.explore}
          </ButtonLink>
        </div>
      </div>
      {image && (
        <Image src={image} alt="" width={740} height={1087} unoptimized className="hidden h-[26rem] w-auto shrink-0 lg:block" />
      )}
      </div>
    </Reveal>
  );
}
