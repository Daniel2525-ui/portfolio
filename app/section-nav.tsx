"use client";

import { useEffect, useRef, useState } from "react";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "solutions", label: "Solutions" },
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

/** The section currently crossing the upper third of the screen. */
function useActiveSection() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const { id } of SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}

/** Vertical list in the dark sidebar, from 1024px up. */
export function SectionNav() {
  const active = useActiveSection();

  return (
    <nav aria-label="Sections" className="hidden flex-col lg:flex">
      {SECTIONS.map(({ id, label }) => {
        const current = active === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-current={current ? "true" : undefined}
            className={`group flex items-center gap-3.5 py-2 text-sm font-bold uppercase tracking-[0.08em] transition-colors ${
              current ? "text-white" : "text-rock-muted hover:text-white"
            }`}
          >
            <span
              aria-hidden="true"
              className={`inline-block transition-all ${
                current ? "h-0.5 w-12 bg-rock-accent" : "h-px w-6 bg-[#5a5146] group-hover:w-12 group-hover:bg-white"
              }`}
            />
            {label}
          </a>
        );
      })}
    </nav>
  );
}

/** Sticky bar across the top below 1024px. Scrolls sideways; keeps the current section in view. */
export function MobileSectionNav() {
  const active = useActiveSection();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const strip = ref.current;
    const link = strip?.querySelector<HTMLElement>(`[href="#${active}"]`);
    if (!strip || !link) return;
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    strip.scrollTo({ left: link.offsetLeft - 24, behavior: instant ? "auto" : "smooth" });
  }, [active]);

  return (
    <nav aria-label="Sections" className="sticky top-0 z-30 border-b border-[#3a3228] bg-rock lg:hidden">
      <div ref={ref} className="flex gap-1 overflow-x-auto px-4 [scrollbar-width:none] sm:px-6">
        {SECTIONS.map(({ id, label }) => {
          const current = active === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-current={current ? "true" : undefined}
              className={`flex min-h-12 shrink-0 items-center border-b-2 px-2.5 text-[13px] font-bold uppercase tracking-[0.08em] transition-colors ${
                current ? "border-rock-accent text-white" : "border-transparent text-rock-muted hover:text-white"
              }`}
            >
              {label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
