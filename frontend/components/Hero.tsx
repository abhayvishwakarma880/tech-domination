"use client";

import { useRef } from "react";
import Btn from "./Btn";
import { HeroArt } from "./art";
import { Marquee, Reveal, SplitText } from "./Motion";
import { gsap, useGSAP, reducedMotion } from "./gsap";
import { waLink } from "@/lib/site";

export default function Hero() {
  const art = useRef<HTMLDivElement>(null);

  // Floating layers + mouse parallax on the illustration
  useGSAP(
    () => {
      if (reducedMotion()) return;
      const layers = gsap.utils.toArray<SVGGElement>("[data-depth]", art.current);
      layers.forEach((l, i) => {
        gsap.to(l, { y: i % 2 ? 10 : -12, duration: 3 + i, ease: "sine.inOut", yoyo: true, repeat: -1 });
      });
      gsap.from(art.current, { opacity: 0, scale: 0.92, duration: 1.4, ease: "power3.out", delay: 0.4 });

      if (!window.matchMedia("(hover: hover)").matches) return;
      const move = (e: MouseEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        layers.forEach((l) => {
          const d = Number(l.dataset.depth);
          gsap.to(l, { x: nx * d * 2, rotation: 0, duration: 0.8, ease: "power2.out", overwrite: "auto" });
          void ny;
        });
      };
      window.addEventListener("mousemove", move);
      return () => window.removeEventListener("mousemove", move);
    },
    { scope: art },
  );

  return (
    <section className="relative overflow-hidden pt-28 md:pt-36" aria-labelledby="hero-title">
      <div className="pointer-events-none absolute left-[58%] top-20 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-blue/[0.035] blur-3xl" />
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Reveal className="mb-7 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-paper/70 px-4 py-2 text-xs font-medium backdrop-blur-sm">
              <span className="pulse-dot h-2 w-2 rounded-full bg-blue" />
              Lucknow, working across India
            </span>
            <span className="hidden text-xs font-semibold uppercase tracking-[0.16em] text-mute sm:inline">
              Websites · Apps · Software
            </span>
          </Reveal>
          <SplitText
            as="h1"
            onLoad
            delay={0.15}
            className="max-w-[760px] text-[clamp(2.75rem,6.1vw,5.35rem)] font-bold leading-[0.98] tracking-[-0.045em]"
          >
            Your next customer is online. *Be there.*
          </SplitText>
          <Reveal delay={0.5} className="mt-7 max-w-xl text-[17px] leading-relaxed text-mute md:text-lg">
            <p id="hero-title" className="sr-only">
              Website, app and software development company in Lucknow
            </p>
            Tech Domination designs and builds websites, mobile apps and custom software that look sharp, load fast and get
            found on Google.
          </Reveal>
          <Reveal delay={0.65} className="mt-8 flex flex-wrap items-center gap-3 md:mt-9">
            <Btn href={waLink()}>Start a project</Btn>
            <Btn href="/#work" variant="ghost" arrow={false}>
              See our work
            </Btn>
          </Reveal>
          <Reveal delay={0.75} className="mt-7 flex items-center gap-5 text-xs font-medium text-mute">
            <span className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[10px] text-paper">✓</span>
              Free initial discussion
            </span>
            <span className="h-4 w-px bg-ink/15" />
            <span>Clear scope & timeline</span>
          </Reveal>
        </div>

        <div ref={art} className="relative mx-auto w-full max-w-[530px] lg:max-w-none">
          <div className="absolute inset-[12%] -z-10 rounded-full border border-blue/10" />
          <div className="absolute inset-[20%] -z-10 rounded-full border border-blue/10" />
          <span className="absolute right-[2%] top-[13%] h-3 w-3 rounded-full bg-blue shadow-[0_0_0_7px_rgba(35,71,245,.08)]" />
          <HeroArt />
        </div>
      </div>

      <div className="mt-14 overflow-hidden border-y border-ink/10 bg-ink py-4 text-xs font-semibold uppercase tracking-[0.22em] text-paper md:mt-20 md:py-5 md:text-sm">
        <Marquee items={["Websites", "Mobile apps", "Custom software", "SEO ready", "Fast on every phone", "Built in Lucknow"]} />
      </div>
    </section>
  );
}
