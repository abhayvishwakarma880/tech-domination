"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "./gsap";

type Mode = { kind: "idle" | "link" | "label"; label: string };

// Custom cursor: a small dot plus a trailing ring.
// Add data-cursor="Label" to any element to turn the ring into a labelled bubble.
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>({ kind: "idle", label: "" });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.documentElement.classList.add("has-cursor");

    const rx = gsap.quickTo(ring.current, "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.5, ease: "power3" });
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08, ease: "power2" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08, ease: "power2" });
    let shown = false;

    const move = (e: MouseEvent) => {
      if (!shown) {
        shown = true;
        gsap.set([ring.current, dot.current], { x: e.clientX, y: e.clientY, opacity: 1 });
      }
      rx(e.clientX);
      ry(e.clientY);
      dx(e.clientX);
      dy(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest?.(
        "[data-cursor],a,button,summary,label,input,textarea,select",
      ) as HTMLElement | null;
      if (!el) return setMode({ kind: "idle", label: "" });
      if (el.dataset.cursor) return setMode({ kind: "label", label: el.dataset.cursor });
      setMode({ kind: "link", label: "" });
    };
    const leave = () => gsap.to([ring.current, dot.current], { opacity: 0, duration: 0.2 });
    const enter = () => shown && gsap.to([ring.current, dot.current], { opacity: 1, duration: 0.2 });

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    document.documentElement.addEventListener("mouseleave", leave);
    document.documentElement.addEventListener("mouseenter", enter);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.documentElement.removeEventListener("mouseleave", leave);
      document.documentElement.removeEventListener("mouseenter", enter);
    };
  }, []);

  const size =
    mode.kind === "label" ? "h-24 w-24" : mode.kind === "link" ? "h-16 w-16" : "h-9 w-9";
  const look =
    mode.kind === "label"
      ? "bg-blue text-white"
      : "mix-blend-difference border border-white" + (mode.kind === "link" ? " bg-white/30" : "");

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] opacity-0"
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full text-[11px] font-semibold uppercase tracking-wider transition-[width,height,background-color] duration-300 ease-out ${size} ${look}`}
        >
          {mode.label}
        </div>
      </div>
      <div
        ref={dot}
        aria-hidden
        className={`pointer-events-none fixed left-0 top-0 z-[100] opacity-0 transition-opacity ${mode.kind === "label" ? "!opacity-0" : ""}`}
      >
        <div className="-translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-white mix-blend-difference" />
      </div>
    </>
  );
}
