"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "solutions", label: "Solutions" },
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

export function SectionNav() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      // A section counts as current once it crosses the upper third of the screen.
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const { id } of SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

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
