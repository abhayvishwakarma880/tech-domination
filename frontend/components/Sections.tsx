"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, reducedMotion } from "./gsap";
import Btn from "./Btn";
import { Marquee, Reveal, ScrollWords, SplitText } from "./Motion";
import { faqs, industries, principles, process_steps, site, waLink } from "@/lib/site";

export function Intro() {
  return (
    <section className="container-x py-24 md:py-40" aria-label="About Tech Domination">
      <ScrollWords className="max-w-6xl text-[clamp(1.8rem,4.6vw,4rem)] font-semibold leading-[1.15] tracking-[-0.03em]">
        We are a development studio in Lucknow. We design and build websites, apps and software that look sharp, load fast and get *found on Google.*
      </ScrollWords>
    </section>
  );
}

export function Principles() {
  return (
    <section className="container-x pb-24 md:pb-36" aria-label="Why Tech Domination">
      <Reveal stagger className="grid gap-px overflow-hidden rounded-[2rem] border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((p, i) => (
          <div key={p.t} className="group relative overflow-hidden bg-paper p-8 md:min-h-72 md:p-10">
            <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-out group-hover:scale-y-100" />
            <div className="relative transition-colors duration-500 group-hover:text-paper">
              <span className="text-sm font-semibold text-blue group-hover:text-white/70">0{i + 1}</span>
              <h3 className="mt-10 text-xl font-bold tracking-tight">{p.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mute transition-colors duration-500 group-hover:text-paper/70">{p.d}</p>
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

export function Process() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.fromTo(
        "[data-line]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-steps]", start: "top 70%", end: "bottom 70%", scrub: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section id="process" ref={root} className="container-x py-24 md:py-36" aria-label="How we work">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue">How we work</Reveal>
          <SplitText as="h2" className="text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.035em]">
            Simple, clear, no surprises.
          </SplitText>
        </div>
        <div data-steps className="relative pl-10 md:pl-16">
          <div className="absolute bottom-0 left-[11px] top-2 w-px bg-ink/10 md:left-[15px]" />
          <div data-line className="absolute bottom-0 left-[11px] top-2 w-px origin-top bg-blue md:left-[15px]" />
          <ol className="space-y-16">
            {process_steps.map((s) => (
              <Reveal as="li" key={s.n} className="relative">
                <span className="absolute -left-10 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-blue md:-left-16 md:h-8 md:w-8">
                  <span className="h-2 w-2 rounded-full bg-white" />
                </span>
                <span className="text-sm font-semibold text-blue">{s.n}</span>
                <h3 className="mt-1 text-3xl font-bold tracking-tight md:text-4xl">{s.t}</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-mute">{s.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Lucknow() {
  return (
    <section id="lucknow" className="overflow-hidden bg-ink py-24 text-paper md:py-36" aria-labelledby="lucknow-title">
      <div className="container-x">
        <Reveal className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue">Local first</Reveal>
        <SplitText as="h2" className="max-w-4xl text-[clamp(2.2rem,5.4vw,5rem)] font-bold leading-[1.05] tracking-[-0.035em]">
          Built in Lucknow. Working across India.
        </SplitText>
        <Reveal className="mt-8 grid gap-8 md:grid-cols-2">
          <p id="lucknow-title" className="max-w-lg text-lg leading-relaxed text-paper/70">
            Lucknow businesses are moving online fast, from clinics and coaching institutes to manufacturers and shops. We
            understand the local market and build websites, apps and software that fit the way Uttar Pradesh does business.
          </p>
          <p className="max-w-lg leading-relaxed text-paper/60">
            Based in Lucknow, we work with clients in Gomti Nagar, Hazratganj, Aliganj, Indira Nagar, Alambagh and across the
            city, and with businesses in other Indian cities over calls and WhatsApp.
          </p>
        </Reveal>
      </div>
      <div className="mt-16 text-[clamp(1.6rem,3.4vw,3rem)] font-semibold tracking-tight text-paper/90">
        <Marquee items={industries} />
      </div>
    </section>
  );
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="container-x py-24 md:py-36" aria-label="Frequently asked questions">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Reveal className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue">FAQ</Reveal>
          <SplitText as="h2" className="text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.035em]">
            Questions we hear often.
          </SplitText>
        </div>
        <Reveal className="divide-y divide-ink/10 border-y border-ink/10">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-semibold md:text-xl"
                  >
                    {f.q}
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/20 transition-all duration-500 ${
                        isOpen ? "rotate-45 bg-blue text-white" : ""
                      }`}
                      aria-hidden
                    >
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" stroke="currentColor" strokeWidth="2" fill="none">
                        <path d="M8 2v12M2 8h12" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 leading-relaxed text-mute">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="px-3 pb-3 md:px-5 md:pb-5" aria-labelledby="cta-title">
      <div className="relative overflow-hidden rounded-[2rem] bg-blue px-6 py-24 text-center text-white md:rounded-[3rem] md:py-40">
        <div className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-10 h-96 w-96 rounded-full bg-ink/30 blur-3xl" />
        <Reveal className="relative mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-white/70">Have a project in mind?</Reveal>
        <SplitText
          as="h2"
          className="relative mx-auto max-w-5xl text-[clamp(2.6rem,7.5vw,7rem)] font-bold leading-[1.02] tracking-[-0.04em]"
        >
          Let&apos;s build something great.
        </SplitText>
        <Reveal className="relative mt-12 flex flex-wrap items-center justify-center gap-4">
          <p id="cta-title" className="sr-only">
            Contact Tech Domination
          </p>
          <Btn href={waLink()} variant="light">
            Chat on WhatsApp
          </Btn>
          <Btn href={`mailto:${site.email}`} variant="ghostLight" arrow={false}>
            {site.email}
          </Btn>
        </Reveal>
      </div>
    </section>
  );
}
