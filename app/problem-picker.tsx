"use client";

import { useState } from "react";

type Problem = { problem: string; fix: string; icon: string; example: [string, string][] };

function Icon({ d, className }: { d: string; className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

export function ProblemPicker({ problems }: { problems: Problem[] }) {
  const [picked, setPicked] = useState(0);
  const current = problems[picked];

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <ul className="flex flex-col gap-1">
        {problems.map((p, i) => {
          const active = i === picked;
          return (
            <li key={p.problem}>
              <button
                type="button"
                aria-pressed={active}
                aria-controls="problem-fix"
                onClick={() => setPicked(i)}
                className={`flex w-full items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left leading-snug transition-colors ${
                  active
                    ? "border-edge bg-card font-bold text-ink shadow-[inset_3px_0_0_var(--color-accent)]"
                    : "border-transparent font-semibold text-muted hover:bg-card hover:text-ink"
                }`}
              >
                <Icon d={p.icon} className={`size-5 shrink-0 ${active ? "text-accent-ink" : "text-subtle"}`} />
                {p.problem}
              </button>
            </li>
          );
        })}
      </ul>

      <div
        id="problem-fix"
        aria-live="polite"
        className="flex flex-col gap-4 rounded-[20px] bg-rock p-6 text-rock-text sm:p-7"
      >
        <p className="text-xs font-bold uppercase tracking-[0.1em] text-rock-accent">The fix</p>
        <p key={picked} className="fade-in font-display text-2xl font-bold leading-tight text-white sm:text-[26px]">
          {current.fix}
        </p>
        <div className="mt-auto flex flex-col gap-2">
          <p className="text-xs text-rock-muted">Example screen</p>
          <ul key={picked} className="fade-in rounded-[14px] bg-card px-4 py-1 text-ink">
            {current.example.map(([label, status]) => (
              <li
                key={label}
                className="flex items-center justify-between gap-3 border-b border-page py-3 text-[15px] last:border-0"
              >
                <span className="font-semibold">{label}</span>
                <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-bold text-accent-deep">{status}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
