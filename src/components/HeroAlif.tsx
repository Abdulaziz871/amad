"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const SLIDE_MS = 5000;
const dir = "/images/main/alif";

// Each photo sits in the alif frame. Where a "pop" version exists, the same shot with its laptop, hand
// or tablet reaching outside the frame fades in on top, so the subject appears to step out of it.
const slides: { frame: string; pop?: string }[] = [
  { frame: "intro-man" },
  { frame: "08-frame", pop: "08-pop" },
  { frame: "02-frame", pop: "02-pop" },
  { frame: "01-frame", pop: "01-pop" },
  { frame: "09-frame", pop: "09-pop" },
  { frame: "intro-woman" },
  { frame: "04-frame", pop: "04-pop" },
  { frame: "05-frame", pop: "05-pop" },
  { frame: "06-frame", pop: "06-pop" },
];

const files = (slide: (typeof slides)[number]) => [slide.frame, slide.pop].filter((name) => name !== undefined);

export function HeroAlif() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const slide = slides[index];
  const next = slides[(index + 1) % slides.length];

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  return (
    <div className="animate-float relative aspect-[945/1108] w-full drop-shadow-2xl">
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.frame}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Image src={`${dir}/${slide.frame}.webp`} alt="" fill priority={index === 0} unoptimized className="object-contain" />
          {slide.pop && (
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.9, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
              <Image src={`${dir}/${slide.pop}.webp`} alt="" fill loading="eager" unoptimized className="object-contain" />
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
      {/* Fetches only the upcoming photo, so the slideshow never flashes empty. */}
      {!reduceMotion && (
        <div className="invisible absolute inset-0" aria-hidden>
          {files(next).map((name) => (
            <Image key={name} src={`${dir}/${name}.webp`} alt="" fill loading="eager" unoptimized />
          ))}
        </div>
      )}
    </div>
  );
}
