"use client";

import { Tabs } from "@heroui/react";
import { ProblemScene, SCENES } from "./problem-scenes";

type Problem = { problem: string; fix: string; icon: string; screen: string; example: [string, string][] };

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

// Status pills keep one meaning everywhere: green is good, orange needs a look, grey is just information.
const GOOD = ["Open", "Paid", "Up", "OK", "Automatic", "Yes"];
const LOOK = ["Checking", "Low", "8 left"];
function pillTone(status: string) {
  if (GOOD.includes(status)) return "bg-ok-soft text-ok";
  if (LOOK.includes(status)) return "bg-accent-soft text-accent-deep";
  return "bg-page text-muted";
}

// The answer panel: the fix, and a small sample screen of what it looks like.
function Fix({
  problem,
  className,
  inquiryHref,
}: {
  problem: Problem;
  className: string;
  inquiryHref: string;
}) {
  return (
    <div
      className={`relative flex-col gap-5 overflow-hidden rounded-[20px] bg-rock p-6 pb-14 text-rock-text sm:p-7 sm:pb-16 ${className}`}
    >
      <div className="flex items-center gap-3">
        <span
          key={problem.problem}
          className="fade-in flex size-10 items-center justify-center rounded-xl bg-accent text-white"
        >
          <Icon d={problem.icon} className="size-5" />
        </span>
        <p className="text-xs font-bold uppercase tracking-[0.1em] text-rock-accent">The fix</p>
      </div>
      <p key={problem.fix} className="fade-in font-display text-2xl font-bold leading-tight text-white sm:text-[26px]">
        {problem.fix}
      </p>

      {/* A small app window, so the fix reads as a real screen rather than a list. */}
      <div className="mt-auto overflow-hidden rounded-2xl bg-card text-ink shadow-[0_18px_40px_-24px_rgba(0,0,0,0.7)]">
        <div className="flex items-center gap-2 border-b border-page px-4 py-2.5">
          <span aria-hidden="true" className="flex gap-1">
            <span className="size-2 rounded-full bg-strata" />
            <span className="size-2 rounded-full bg-strata" />
            <span className="size-2 rounded-full bg-strata" />
          </span>
          <span className="ml-1 text-xs font-bold text-muted">{problem.screen}</span>
          <span className="ml-auto text-[11px] font-semibold text-subtle">Example</span>
        </div>
        <ul key={problem.problem} className="px-4 py-1">
          {problem.example.map(([label, status], i) => (
            <li
              key={label}
              className="fade-in flex items-center justify-between gap-3 border-b border-page py-3 text-[15px] last:border-0"
              style={{ animationDelay: `${0.08 + i * 0.07}s` }}
            >
              <span className="font-semibold">{label}</span>
              <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${pillTone(status)}`}>
                {status}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <a
        href={inquiryHref}
        className="inline-flex min-h-11 items-center self-start text-sm font-bold text-white transition-colors hover:text-rock-accent"
      >
        Need this? Tell me about it →
      </a>

      {/* The rock layers along the bottom edge. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 40"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full"
      >
        <g fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke">
          <path d="M0 12 C 60 4, 140 20, 220 10 S 340 2, 400 14" stroke="#2e2820" vectorEffect="non-scaling-stroke" />
          <path d="M0 24 C 70 16, 150 32, 230 22 S 350 14, 400 26" stroke="#3a3228" vectorEffect="non-scaling-stroke" />
          <path
            d="M0 35 C 60 27, 150 42, 240 33 S 350 25, 400 37"
            stroke="#c2410c"
            strokeOpacity="0.6"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </svg>
    </div>
  );
}

// HeroUI Tabs: arrow keys move between problems, and its indicator slides to the picked tab.
export function ProblemPicker({ problems, inquiryHref }: { problems: Problem[]; inquiryHref: string }) {
  return (
    <Tabs className="gap-4">
      <Tabs.ListContainer className="self-start bg-[rgb(17_18_20/0.06)] max-w-full">
        <Tabs.List aria-label="Problems I solve">
          {problems.map((p) => (
            <Tabs.Tab
              key={p.screen}
              id={p.screen}
              className="h-10 gap-2 whitespace-nowrap px-4 text-[15px] font-semibold text-muted aria-selected:text-ink"
            >
              <Icon d={p.icon} className="size-4 shrink-0" />
              {p.screen}
              <Tabs.Indicator className="bg-card" />
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs.ListContainer>
      {problems.map((p) => (
        <Tabs.Panel key={p.screen} id={p.screen} className="grid gap-4 p-0 md:grid-cols-[1.15fr_1fr]">
          {/* The problem, with a small moving picture of it rising from a colour wash at the bottom. */}
          <div
            className="relative flex min-h-[400px] flex-col gap-3 overflow-hidden rounded-[20px] border border-edge p-6 sm:min-h-[460px] sm:p-8"
            style={{ background: `linear-gradient(180deg, var(--color-card) 30%, ${SCENES[p.screen]?.tint ?? "var(--color-card)"} 100%)` }}
          >
            <ProblemScene screen={p.screen} />
            <p
              className="relative text-xs font-bold uppercase tracking-[0.1em] text-subtle"
              style={{ color: SCENES[p.screen]?.tag }}
            >
              Sounds familiar?
            </p>
            <p className="fade-in relative max-w-[16ch] font-display text-2xl font-bold leading-tight text-ink sm:text-[28px]">
              “{p.problem}”
            </p>
          </div>
          <Fix problem={p} className="flex" inquiryHref={inquiryHref} />
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}
