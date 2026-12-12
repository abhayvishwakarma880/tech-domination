"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "./gsap";

/** Wrapper that pulls its child slightly toward the mouse. */
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const o = outer.current!;
    const xTo = gsap.quickTo(inner.current, "x", { duration: 0.7, ease: "elastic.out(1,0.4)" });
    const yTo = gsap.quickTo(inner.current, "y", { duration: 0.7, ease: "elastic.out(1,0.4)" });
    const move = (e: MouseEvent) => {
      const r = o.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    o.addEventListener("mousemove", move);
    o.addEventListener("mouseleave", leave);
    return () => {
      o.removeEventListener("mousemove", move);
      o.removeEventListener("mouseleave", leave);
    };
  }, [strength]);

  return (
    <div ref={outer} className="-m-3 inline-block p-3">
      <div ref={inner}>{children}</div>
    </div>
  );
}

const variants = {
  dark: "bg-ink text-paper",
  light: "bg-paper text-ink",
  ghost: "border border-ink/25 text-ink",
  ghostLight: "border border-paper/30 text-paper",
};

/** Pill button: magnetic pull, blue fill sweeps up on hover, label rolls, arrow slides. */
export default function Btn({
  href,
  children,
  variant = "dark",
  arrow = true,
}: {
  href: string;
  children: string;
  variant?: keyof typeof variants;
  arrow?: boolean;
}) {
  const cls = `group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-7 py-4 text-sm font-semibold transition-colors duration-500 hover:text-white ${variants[variant]}`;
  const content = (
    <>
      <span className="absolute left-0 top-full h-[160%] w-full rounded-[50%] bg-blue transition-all duration-500 ease-out group-hover:top-[-30%]" />
      <span className="relative block h-[1.3em] overflow-hidden">
        <span className="block transition-transform duration-500 ease-out group-hover:-translate-y-full">{children}</span>
        <span className="absolute left-0 top-full block transition-transform duration-500 ease-out group-hover:-translate-y-full">
          {children}
        </span>
      </span>
      {arrow && (
        <svg
          className="relative h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-rotate-45"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden
        >
          <path d="M2 8h12M9 3l5 5-5 5" />
        </svg>
      )}
    </>
  );
  const external = /^(https?:|mailto:|tel:)/.test(href);
  return (
    <Magnetic>
      {external ? (
        <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
          {content}
        </a>
      ) : (
        <Link href={href} className={cls}>
          {content}
        </Link>
      )}
    </Magnetic>
  );
}
