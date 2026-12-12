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
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Reveal className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-ink/15 px-4 py-2 text-xs font-medium">
            <span className="pulse-dot h-2 w-2 rounded-full bg-blue" />
            Lucknow, working across India
          </Reveal>
          <SplitText
            as="h1"
            onLoad
            delay={0.15}
            className="text-[clamp(2.7rem,6.1vw,5.6rem)] font-bold leading-[1.02] tracking-[-0.04em]"
          >
            Your next customer is online. *Be there.*
          </SplitText>
          <Reveal delay={0.5} className="mt-8 max-w-xl text-lg leading-relaxed text-mute">
            <p id="hero-title" className="sr-only">
              Website, app and software development company in Lucknow
            </p>
            Tech Domination designs and builds websites, mobile apps and custom software that look sharp, load fast and get
            found on Google.
          </Reveal>
          <Reveal delay={0.65} className="mt-10 flex flex-wrap items-center gap-4">
            <Btn href={waLink()}>Start a project</Btn>
            <Btn href="/#work" variant="ghost" arrow={false}>
              See our work
            </Btn>
          </Reveal>
        </div>

        <div ref={art} className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
          <HeroArt />
        </div>
      </div>

      <div className="mt-16 border-y border-ink/10 py-5 text-sm font-semibold uppercase tracking-[0.2em] md:mt-24">
        <Marquee items={["Websites", "Mobile apps", "Custom software", "SEO ready", "Fast on every phone", "Built in Lucknow"]} />
      </div>
    </section>
  );
}
