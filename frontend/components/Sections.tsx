"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, useGSAP, reducedMotion } from "./gsap";
import Btn from "./Btn";
import { Marquee, Reveal, ScrollWords, SplitText } from "./Motion";
import { faqs, industries, principles, process_steps, site, waLink } from "@/lib/site";

const principleIcons = [
  "M4 5h16v14H4z M8 9h8 M8 13h5",
  "M10.5 18a7.5 7.5 0 1 1 5.3-2.2L21 21 M8 10h5 M8 13h3",
  "m13 2-9 12h7l-1 8 10-13h-7z",
  "M4 5h16v12h-9l-5 4z M8 10h8 M8 13h5",
];

export function Intro() {
  return (
    <section className="container-x py-24 md:py-40" aria-label="About Tech Domination">
      <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-end">
        <ScrollWords className="max-w-5xl text-[clamp(1.8rem,4.6vw,4rem)] font-semibold leading-[1.12] tracking-[-0.03em]">
          We are a development studio in Lucknow. We design and build websites, apps and software that look sharp, load fast and get *found on Google.*
        </ScrollWords>
        <Reveal className="overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white p-3 shadow-[0_20px_60px_rgba(21,23,28,.08)]">
          <Image
            src="/illustrations/studio-dashboard.svg"
            alt="Illustration of a clean business dashboard and website interface"
            width={560}
            height={360}
            className="h-auto w-full rounded-2xl"
          />
          <div className="flex items-center justify-between gap-4 px-3 pb-2 pt-3">
            <div>
              <strong className="block text-sm font-semibold">Digital, made clear.</strong>
              <span className="mt-1 block text-xs text-mute">Thoughtful design, built to perform.</span>
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue text-sm text-white" aria-hidden>↗</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Principles() {
  return (
    <section className="container-x pb-24 md:pb-36" aria-label="Why Tech Domination">
      <Reveal stagger className="grid gap-px overflow-hidden rounded-[2rem] border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((p, i) => (
          <div key={p.t} className="group relative overflow-hidden border border-transparent bg-paper p-8 transition-all duration-500 hover:-translate-y-1 hover:border-ink/10 hover:shadow-[0_20px_50px_rgba(21,23,28,.08)] md:min-h-72 md:p-10">
            <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-out group-hover:scale-y-100" />
            <div className="relative transition-colors duration-500 group-hover:text-paper">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-blue group-hover:text-white/70">0{i + 1}</span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blue/10 text-blue transition-colors group-hover:bg-white/10 group-hover:text-white">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d={principleIcons[i]} />
                  </svg>
                </span>
              </div>
              <h3 className="mt-7 text-xl font-bold tracking-tight">{p.t}</h3>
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
          <Reveal className="mt-8 hidden overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white p-2 shadow-[0_20px_60px_rgba(21,23,28,.08)] lg:block">
            <Image
              src="/illustrations/project-workflow.svg"
              alt="Four clear project stages: discovery, design, build, and launch"
              width={560}
              height={320}
              className="h-auto w-full rounded-2xl"
            />
          </Reveal>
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
        <Reveal className="mt-8 grid gap-8 md:grid-cols-[1.3fr_0.7fr]">
          <p id="lucknow-title" className="max-w-lg text-lg leading-relaxed text-paper/70">
            Lucknow businesses are moving online fast, from clinics and coaching institutes to manufacturers and shops. We
            understand the local market and build websites, apps and software that fit the way Uttar Pradesh does business.
          </p>
          <div className="overflow-hidden rounded-[1.75rem] border border-paper/10 bg-white/5 p-2">
            <Image
              src="/illustrations/local-network.svg"
              alt="Illustration showing Tech Domination connecting from Lucknow with businesses across India"
              width={560}
              height={320}
              className="h-auto w-full rounded-2xl"
            />
          </div>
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
      <div className="relative overflow-hidden rounded-[2rem] bg-blue px-6 py-10 text-center text-white md:rounded-[3rem] md:py-16">
        <div className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-10 h-96 w-96 rounded-full bg-ink/30 blur-3xl" />
        <Reveal className="relative mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white/70">Have a project in mind?</Reveal>
        <SplitText
          as="h2"
          className="relative mx-auto max-w-none text-[clamp(1.65rem,5vw,4.4rem)] font-bold leading-[1.02] tracking-[-0.04em] md:whitespace-nowrap"
        >
          Let&apos;s build something great.
        </SplitText>
        <Reveal className="relative mt-6 flex flex-wrap items-center justify-center gap-4 md:mt-8">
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
