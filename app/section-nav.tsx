"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { BrandMark } from "./brand-mark";
import { MotionToggle } from "./motion-toggle";
import { SidebarHouse } from "./sidebar-house";

const SECTIONS = [
  { id: "about", label: "About", note: "laying the ground" },
  { id: "solutions", label: "Solutions", note: "walls are up" },
  { id: "work", label: "Work", note: "windows are in" },
  { id: "process", label: "Process", note: "roof is on" },
  { id: "faq", label: "FAQ", note: "door is hung" },
  { id: "contact", label: "Contact", note: "lights on, come in!" },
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

/** Sidebar menu from 1024px up. Each section reached adds a part to the house below it. */
export function SectionNav() {
  const active = useActiveSection();
  const step = SECTIONS.findIndex((s) => s.id === active);

  return (
    <>
      <nav aria-label="Sections" className="sidenav relative z-10 hidden flex-col lg:flex">
        {SECTIONS.map(({ id, label, note }, i) => {
          const current = i === step;
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-current={current ? "true" : undefined}
              className={`group flex items-center gap-4 text-[17px] font-bold transition-colors ${
                current ? "text-white" : "text-rock-muted hover:text-white"
              }`}
            >
              {/* A brick per section: laid once passed, bright while current. */}
              <span
                aria-hidden="true"
                className={`h-[11px] w-[22px] shrink-0 rounded-[3px] transition duration-500 ${
                  current ? "scale-[1.18] bg-rock-accent" : i < step ? "bg-[#a8400f]" : "bg-[#3a3228] group-hover:bg-[#5a5146]"
                }`}
              />
              {label}
              <span
                aria-hidden="true"
                className={`ml-auto whitespace-nowrap font-[family-name:var(--font-caveat)] text-[23px] leading-none text-rock-accent transition duration-500 ${
                  current ? "" : "translate-x-3 opacity-0"
                }`}
              >
                {note}
              </span>
            </a>
          );
        })}
      </nav>
      <SidebarHouse step={step} />
      <MotionToggle tone="light" className="absolute bottom-2 right-6 z-10 hidden lg:inline-flex" />
    </>
  );
}

/** Below 1024px: a bar that stays at the top, with the brand and a menu button that opens the sections. */
export function MobileSectionNav() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const currentLabel = SECTIONS.find((s) => s.id === active)?.label;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav aria-label="Sections" className="sticky top-0 z-30 lg:hidden">
      <div className="@container relative flex min-h-16 items-center gap-3 border-b border-rock-raised bg-rock px-5 text-rock-text sm:px-8">
        <a href="#about" onClick={() => setOpen(false)} className="flex min-h-11 min-w-0 flex-1 items-center gap-3">
          <BrandMark className="size-9 shrink-0" />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-[15px] font-bold text-white">Wisdom Builds</span>
            <span className="truncate text-xs font-semibold text-rock-muted">By wisdom a house is built</span>
          </span>
        </a>
        <button
          type="button"
          aria-label={`${currentLabel}, menu`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          className="-mr-2 flex min-h-11 shrink-0 items-center gap-2.5 rounded-xl px-3 text-white transition-colors hover:bg-white/5"
        >
          <span aria-hidden="true" className="hidden text-xs font-bold uppercase tracking-[0.08em] text-rock-accent @min-[21rem]:inline">
            {currentLabel}
          </span>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            {/* Tap outside the menu to close it. */}
            <motion.div
              aria-hidden="true"
              onClick={() => setOpen(false)}
              className="fixed inset-0 -z-10 bg-black/45"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.ul
              id="mobile-menu"
              className="absolute inset-x-0 top-full flex flex-col gap-1 rounded-b-3xl bg-rock px-3 pb-5 pt-2 shadow-[0_24px_40px_-24px_rgba(0,0,0,0.7)] sm:px-6"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              {SECTIONS.map(({ id, label }) => {
                const current = active === id;
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      aria-current={current ? "true" : undefined}
                      className={`flex min-h-12 items-center gap-3.5 rounded-xl px-3 text-[15px] font-bold uppercase tracking-[0.08em] transition-colors ${
                        current ? "bg-white/5 text-white" : "text-rock-muted hover:text-white"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`inline-block ${current ? "h-0.5 w-8 bg-rock-accent" : "h-px w-4 bg-[#5a5146]"}`}
                      />
                      {label}
                    </a>
                  </li>
                );
              })}
              <li>
                <MotionToggle tone="light" className="px-3" />
              </li>
            </motion.ul>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
