"use client";

import { Fragment, useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP, reducedMotion } from "./gsap";

/** Words wrapped in *asterisks* are shown in the accent colour. */
function tokens(text: string) {
  let on = false;
  return text.split(" ").map((raw) => {
    let w = raw;
    if (w.startsWith("*")) {
      on = true;
      w = w.slice(1);
    }
    const accent = on;
    if (w.endsWith("*")) {
      on = false;
      w = w.slice(0, -1);
    }
    return { word: w, accent };
  });
}

/** Headline where every word slides up out of a mask. */
export function SplitText({
  children,
  as: Tag = "h2",
  className = "",
  delay = 0,
  onLoad = false,
}: {
  children: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  onLoad?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const words = tokens(children);

  useGSAP(
    () => {
      const els = ref.current!.querySelectorAll("[data-w]");
      if (reducedMotion()) {
        gsap.set(els, { yPercent: 0, y: 0 });
        return;
      }
      gsap.fromTo(
        els,
        { yPercent: 110, y: 0 },
        {
          yPercent: 0,
          y: 0,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.07,
          delay,
          scrollTrigger: onLoad ? undefined : { trigger: ref.current, start: "top 88%", once: true },
        },
      );
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} aria-label={children.replace(/\*/g, "")}>
      {words.map((t, i) => (
        <Fragment key={i}>
          <span aria-hidden className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <span data-w className={`inline-block ${t.accent ? "text-blue" : ""}`}>
              {t.word}
            </span>
          </span>{" "}
        </Fragment>
      ))}
    </Tag>
  );
}

/** Fade and rise when scrolled into view. Use stagger to animate direct children one by one. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  stagger = false,
  y = 50,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: boolean;
  y?: number;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current!;
      const targets = stagger ? Array.from(el.children) : [el];
      if (reducedMotion()) {
        gsap.set(targets, { opacity: 1 });
        return;
      }
      gsap.fromTo(
        targets,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          delay,
          stagger: stagger ? 0.12 : 0,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        },
      );
      if (stagger) gsap.set(el, { opacity: 1 });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} data-reveal>
      {children}
    </Tag>
  );
}

/** Paragraph whose words light up as you scroll through it. */
export function ScrollWords({ children, className = "" }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = tokens(children);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const els = ref.current!.querySelectorAll("[data-sw]");
      gsap.fromTo(
        els,
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.12,
          scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 50%", scrub: true },
        },
      );
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={className}>
      {words.map((t, i) => (
        <Fragment key={i}>
          <span data-sw className={t.accent ? "text-blue" : ""}>
            {t.word}
          </span>{" "}
        </Fragment>
      ))}
    </p>
  );
}

/** Endless horizontal ticker. */
export function Marquee({
  items,
  className = "",
  reverse = false,
}: {
  items: string[];
  className?: string;
  reverse?: boolean;
}) {
  const row = (
    <ul className="flex shrink-0 items-center" aria-hidden>
      {items.map((t, i) => (
        <li key={i} className="flex items-center whitespace-nowrap">
          <span className="px-5 md:px-9">{t}</span>
          <span className="h-2 w-2 shrink-0 rounded-full bg-blue ring-4 ring-blue/15" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`marquee overflow-hidden ${className}`}>
      <p className="sr-only">{items.join(", ")}</p>
      <div className={`marquee-track flex w-max ${reverse ? "marquee-reverse" : ""}`}>
        {row}
        {row}
      </div>
    </div>
  );
}
