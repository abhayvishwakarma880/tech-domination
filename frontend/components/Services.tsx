"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "./gsap";
import { Reveal, SplitText } from "./Motion";
import { ServiceArt } from "./art";
import { services } from "@/lib/site";

const skins = [
  { card: "bg-white text-ink", chip: "border-ink/15 text-ink", mute: "text-mute", panel: "bg-paper" },
  { card: "bg-ink text-paper", chip: "border-paper/25 text-paper", mute: "text-paper/60", panel: "bg-white/5" },
  { card: "bg-blue text-white", chip: "border-white/40 text-white", mute: "text-white/75", panel: "bg-white/10" },
];

export default function Services() {
  const root = useRef<HTMLElement>(null);

  // Each card shrinks slightly and dims as the next one slides over it
  useGSAP(
    () => {
      if (reducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card.firstElementChild, {
            scale: 0.92,
            opacity: 0.55,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top 85%", end: "top 15%", scrub: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="services" ref={root} className="container-x py-24 md:py-36" aria-labelledby="services-title">
      <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
        <div>
          <Reveal className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue">What we build</Reveal>
          <SplitText as="h2" className="text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.035em]">
            Three things, done properly.
          </SplitText>
        </div>
        <Reveal className="max-w-md text-mute md:justify-self-end">
          <p id="services-title">
            Websites that get found, apps people keep, and software that takes manual work off your team.
          </p>
        </Reveal>
      </div>

      <div className="space-y-6">
        {services.map((s, i) => {
          const k = skins[i];
          return (
            <div key={s.slug} data-card className="md:sticky md:top-24">
              <article
                className={`group grid gap-8 overflow-hidden rounded-[2rem] border border-black/5 p-7 shadow-[0_24px_70px_rgba(21,23,28,.08)] transition-transform duration-500 md:min-h-[26rem] md:grid-cols-[1fr_1fr] md:p-12 ${k.card}`}
              >
                <div className="flex flex-col justify-between gap-8">
                  <div>
                    <span className={`inline-flex h-10 w-10 items-center justify-center rounded-full border text-xs font-semibold ${k.chip}`}>
                      {s.num}
                    </span>
                    <h3 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">{s.title}</h3>
                    <p className={`mt-5 max-w-md leading-relaxed ${k.mute}`}>{s.summary}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {s.tech.map((t) => (
                        <li key={t} className={`rounded-full border px-3.5 py-1.5 text-xs font-medium ${k.chip}`}>
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href={`/services/${s.slug}`}
                    data-cursor="Open"
                    className="group inline-flex w-fit items-center gap-3 text-sm font-semibold"
                  >
                    <span className="relative">
                      Explore {s.short.toLowerCase()}
                      <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 group-hover:scale-x-100" />
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-current transition-all duration-500 group-hover:-rotate-45 group-hover:bg-white group-hover:text-ink">
                      <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                        <path d="M2 8h12M9 3l5 5-5 5" />
                      </svg>
                    </span>
                  </Link>
                </div>
                <div className={`relative flex items-center justify-center overflow-hidden rounded-3xl p-6 ${k.panel}`}>
                  <div className="pointer-events-none absolute right-5 top-5 h-2 w-2 rounded-full bg-blue/70 ring-8 ring-blue/5" />
                  <div className="w-full max-w-md transition-transform duration-700 hover:scale-105">
                    <ServiceArt kind={s.art} />
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}
