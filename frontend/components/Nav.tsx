"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "./gsap";
import { Magnetic } from "./Btn";
import { waLink } from "@/lib/site";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#work", label: "Work" },
  { href: "/#process", label: "Process" },
  { href: "/#faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <path d="M20 24H180V60H20Z M62 60H98V180H62Z" fill="currentColor" />
      <path d="M110 72H118C150 72 176 96 176 126C176 156 150 180 118 180H110Z" fill="#2347F5" />
    </svg>
  );
}

export default function Nav() {
  const navRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 24);
    const frame = window.requestAnimationFrame(updateScrolled);
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScrolled);
    };
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // Sliding Pill Logic
  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = e.currentTarget;
    const nav = navRef.current;
    const pill = pillRef.current;
    
    if (!nav || !pill) return;

    const targetRect = target.getBoundingClientRect();
    const navRect = nav.getBoundingClientRect();

    gsap.to(pill, {
      x: targetRect.left - navRect.left,
      width: targetRect.width,
      opacity: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    if (!pillRef.current) return;
    gsap.to(pillRef.current, { opacity: 0, duration: 0.2 });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          open
            ? "border-b border-transparent bg-ink/95 shadow-sm backdrop-blur-xl"
            : scrolled
              ? "border-b border-ink/10 bg-paper/90 shadow-sm backdrop-blur-xl"
              : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container-x flex items-center justify-between py-4">
          <Link
            href="/"
            data-cursor="Home"
            className="relative z-[60] flex items-center gap-2.5 text-ink"
            aria-label="Tech Domination home"
          >
            <span className={open ? "text-paper" : ""}>
              <LogoMark />
            </span>
            <span className={`text-[15px] font-semibold tracking-tight ${open ? "text-paper" : ""}`}>Tech Domination</span>
          </Link>

          {/* Updated Navbar */}
          <nav
            ref={navRef}
            onMouseLeave={handleMouseLeave}
            className="relative hidden items-center gap-1 rounded-full border border-ink/10 bg-paper/80 px-2 py-1.5 backdrop-blur-md md:flex"
            aria-label="Main"
          >
            {/* Sliding Background Pill */}
            <div
              ref={pillRef}
              className="absolute left-0 top-1/2 -translate-y-1/2 h-[calc(100%-12px)] rounded-full bg-ink opacity-0 pointer-events-none"
              style={{ width: 0 }}
            />

            {links.map((l) => {
              // Active state check
              const isActive = pathname === l.href || (l.href === "/#services" && pathname === "/");
              
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onMouseEnter={handleMouseEnter}
                  className={`group relative z-10 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                    isActive ? "text-blue" : "text-ink"
                  }`}
                >
                  {/* Text Roll Animation */}
                  <span className="relative block h-[1.2em] overflow-hidden">
                    <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                      {l.label}
                    </span>
                    <span className="absolute left-0 top-full block transition-transform duration-300 ease-out group-hover:-translate-y-full text-paper">
                      {l.label}
                    </span>
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <Magnetic strength={0.25}>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-blue px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105"
              >
                Start a project
              </a>
            </Magnetic>
          </div>

          <button
            className="relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-ink/15 bg-paper md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span className={`h-0.5 w-5 bg-ink transition-transform ${open ? "translate-y-1 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-ink transition-transform ${open ? "-translate-y-1 -rotate-45" : ""}`} />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-ink px-6 pt-28 text-paper transition-[clip-path] duration-700 ease-[cubic-bezier(.77,0,.18,1)] md:hidden ${
          open ? "[clip-path:circle(150%_at_90%_5%)]" : "[clip-path:circle(0%_at_90%_5%)]"
        }`}
        aria-hidden={!open}
      >
        <ul className="space-y-2">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setOpen(false)} className="block py-2 text-5xl font-bold tracking-tight">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <a href={waLink()} className="mt-10 inline-block rounded-full bg-blue px-7 py-4 font-semibold text-white">
          Start a project
        </a>
      </div>
    </>
  );
}