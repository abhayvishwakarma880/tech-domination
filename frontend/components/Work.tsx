"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { gsap } from "./gsap";
import { Reveal, SplitText } from "./Motion";
import { Thumb } from "./art";
import { projects, type Project } from "@/lib/site";

/** 3D tilt that follows the mouse, with a soft light glare. */
function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const el = useRef<HTMLDivElement>(null);
  const fine = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const move = (e: React.MouseEvent) => {
    if (!fine()) return;
    const r = el.current!.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    gsap.to(el.current, {
      rotateY: (px - 0.5) * 12,
      rotateX: (0.5 - py) * 12,
      transformPerspective: 900,
      duration: 0.5,
      ease: "power2.out",
    });
    el.current!.style.setProperty("--gx", `${px * 100}%`);
    el.current!.style.setProperty("--gy", `${py * 100}%`);
  };
  const leave = () => gsap.to(el.current, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "elastic.out(1,.5)" });

  return (
    <div ref={el} onMouseMove={move} onMouseLeave={leave} className={`group relative ${className}`} style={{ willChange: "transform" }}>
      {children}
      <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] opacity-0 transition-opacity duration-500 [background:radial-gradient(500px_circle_at_var(--gx,50%)_var(--gy,50%),rgba(255,255,255,.35),transparent_45%)] group-hover:opacity-100" />
    </div>
  );
}

function Card({ p }: { p: Project }) {
  const media = (
    <div className={`relative ${p.image ? "aspect-[2/1] bg-[#f8e9ef]" : "aspect-[3/2] bg-white"} overflow-hidden rounded-[1.5rem] border border-ink/10`}>
      <div className="h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-110">
        {p.image ? (
          <Image
            src={p.image}
            alt={`${p.name} website screenshot`}
            fill
            sizes="(min-width:768px) 50vw, 100vw"
            className="object-contain"
          />
        ) : (
          <Thumb variant={p.variant} tone={p.tone} />
        )}
      </div>
    </div>
  );
  const body = (
    <div className="mt-6 flex items-start justify-between gap-4">
      <div>
        <h3 className="text-xl font-bold tracking-tight md:text-2xl">{p.name}</h3>
        <p className="mt-1 text-sm font-medium text-blue">{p.type}</p>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-mute">{p.blurb}</p>
      </div>
      <ul className="flex shrink-0 flex-wrap justify-end gap-1.5">
        {p.tags.map((t) => (
          <li key={t} className="rounded-full border border-ink/15 px-3 py-1 text-xs font-medium">
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
  const inner = (
    <Tilt>
      {media}
      {body}
    </Tilt>
  );
  return p.url ? (
    <a href={p.url} target="_blank" rel="noopener noreferrer" data-cursor="Visit" className="block">
      {inner}
    </a>
  ) : (
    inner
  );
}

export default function Work() {
  return (
    <section id="work" className="bg-white py-24 md:py-36" aria-labelledby="work-title">
      <div className="container-x">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue">Selected work</Reveal>
            <SplitText as="h2" className="text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.035em]">
              Built for real businesses.
            </SplitText>
          </div>
          <Reveal className="max-w-sm text-mute">
            <p id="work-title">A few of the websites, apps and systems we have designed and built for clients.</p>
          </Reveal>
        </div>

        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.name} className={i % 2 ? "md:mt-24" : ""}>
              <Card p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
