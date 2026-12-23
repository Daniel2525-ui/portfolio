"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useOnScreen, usePausedMotion, useReducedMotion } from "./use-motion";

// The small app screen in the Solutions "fix" card, showing the fix at work: bookings fill in, payments
// land as Paid, stock reorders itself. Sample data. Motion lives in globals.css (fx-* classes); the
// numbers count here on a 6 s loop of 60 steps, matching the CSS loops.

const OK = "bg-ok-soft text-ok";
const LOOK = "bg-accent-soft text-accent-deep";
const pill = "shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold";
const row = "flex items-center justify-between gap-3 border-b border-page py-2.5 text-[15px] font-semibold last:border-0";
const STEPS = 60;

/** The glow colour behind each fix card, keyed by Problem.screen. */
export const FIX_GLOW: Record<string, string> = {
  Bookings: "#f97316",
  Payments: "#22c55e",
  Dashboard: "#facc15",
  Inventory: "#f59e0b",
  Automations: "#8b5cf6",
  "Your website": "#3b82f6",
};

const at = (s: number): CSSProperties => ({ animationDelay: `${s}s` });
const peso = (n: number) => `₱${Math.round(n).toLocaleString("en-PH")}`;

/** A status pill whose word changes: `from` fades up and out, `to` fades in. Reduced motion shows `to`. */
function Swap({ from, to, fromTone, toTone, delay = 0 }: { from: string; to: string; fromTone: string; toTone: string; delay?: number }) {
  return (
    <span className="inline-grid shrink-0 text-center">
      <span className={`fx-swap-a [grid-area:1/1] ${pill} ${fromTone}`} style={at(delay)}>
        {from}
      </span>
      <span className={`fx-swap-b [grid-area:1/1] ${pill} ${toTone}`} style={at(delay)}>
        {to}
      </span>
    </span>
  );
}

function Toast({ children }: { children: ReactNode }) {
  return (
    <div className="fx-toast absolute inset-x-3 bottom-3 flex items-center gap-2.5 rounded-xl bg-rock px-3 py-2.5 text-[13px] font-bold text-white">
      <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#22c55e] text-xs">✓</span>
      <span className="truncate">{children}</span>
    </div>
  );
}

function Foot({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3 pt-2.5 text-[13px] font-semibold text-muted">
      <span>{label}</span>
      {children}
    </div>
  );
}

const big = "font-display text-[22px] font-bold text-ink";
const meter = "mt-1.5 h-2 overflow-hidden rounded-full bg-page";

type Screen = (p: { example: [string, string][]; p: number; step: number }) => ReactNode;

const SCREENS: Record<string, { top: string; Body: Screen }> = {
  Bookings: {
    top: "yourbusiness.com/book",
    Body: ({ example }) => (
      <>
        {example.map(([day], i) =>
          i === 1 ? (
            <div key={day} className={`${row} fx-highlight -mx-2 rounded-[10px] px-2`}>
              {day}
              <Swap from="Open" fromTone={OK} to="Booked ✓" toTone={LOOK} />
            </div>
          ) : (
            <div key={day} className={row}>
              {day}
              <span className={`${pill} ${OK}`}>Open</span>
            </div>
          ),
        )}
        <Foot label="“Still available?” messages today">
          <strong className={big}>0</strong>
        </Foot>
        <div className="h-12" />
        <Toast>New booking · deposit paid</Toast>
      </>
    ),
  },
  Payments: {
    top: "Payments",
    Body: ({ example, p }) => (
      <>
        {example.map(([label], i) => (
          <div key={label} className={`${row} fx-slide`} style={at(i * 0.5)}>
            {label}
            <Swap from="Checking" fromTone={LOOK} to="Paid" toTone={OK} delay={i * 0.5} />
          </div>
        ))}
        <Foot label="Collected today, all matched">
          <strong className={big}>{peso(16500 * p)}</strong>
        </Foot>
      </>
    ),
  },
  Dashboard: {
    top: "Dashboard",
    Body: ({ example, p }) => (
      <>
        {/* The peso total gets its own row: it is too wide for a third of the card. */}
        <div className="grid grid-cols-2 gap-2 pt-2">
          {example.map(([label, value]) => (
            <div
              key={label}
              className="rounded-xl bg-page/70 p-2.5 first:col-span-2 first:flex first:flex-wrap first:items-center first:justify-between first:gap-x-3"
            >
              <small className="block text-[11px] font-bold leading-tight text-muted">{label}</small>
              <strong className={big}>{Number(value) ? Math.round(Number(value) * p) : peso(48200 * p)}</strong>
            </div>
          ))}
        </div>
        <svg viewBox="0 0 300 92" preserveAspectRatio="none" className="mt-2 h-[92px] w-full" aria-hidden="true">
          <defs>
            <linearGradient id="fx-area" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="var(--color-accent)" stopOpacity=".25" />
              <stop offset="1" stopColor="var(--color-accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="fx-area" d="M0 78 L50 66 L100 70 L150 48 L200 52 L250 28 L300 14 L300 92 L0 92Z" fill="url(#fx-area)" />
          <path
            className="fx-draw"
            d="M0 78 L50 66 L100 70 L150 48 L200 52 L250 28 L300 14"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <Foot label="Compared with last week">
          <span className={`fx-up ${pill} ${OK}`}>Up 12%</span>
        </Foot>
      </>
    ),
  },
  Inventory: {
    top: "Inventory",
    Body: ({ example, step }) => {
      // An egg tart sells every 0.8 s until 3 are left; then the bar turns orange.
      const tarts = Math.max(3, 8 - Math.floor(step / 8));
      const fill = [tarts * 5, 18, 76];
      return (
        <>
          {example.map(([label, status], i) => {
            const low = i === 0 ? tarts <= 3 : status === "Low";
            const word = i === 0 ? `${tarts} left` : status;
            return (
              <div key={label} className="border-b border-page py-2 last:border-0">
                <div className="flex items-center justify-between gap-3 text-[15px] font-semibold">
                  {label}
                  <span className={`${pill} ${low ? LOOK : OK}`}>{word}</span>
                </div>
                <div className={meter}>
                  <i
                    className="block h-full rounded-full transition-[width,background-color] duration-500"
                    style={{ width: `${fill[i] ?? 50}%`, background: low ? "#f97316" : "#22c55e" }}
                  />
                </div>
              </div>
            );
          })}
          <div className="h-12" />
          <Toast>Restock ordered for {example[1]?.[0] ?? "stock"}</Toast>
        </>
      );
    },
  },
  Automations: {
    top: "Automations · today",
    Body: ({ example, p, step }) => {
      const when = ["7:00 AM", "after each sale", "9:00 AM"];
      return (
        <>
          {example.map(([label], i) => {
            const done = step >= 10 + i * 12;
            return (
              <div key={label} className="flex items-center gap-2.5 border-b border-page py-2.5 text-[15px] font-semibold last:border-0">
                <span className="relative size-[22px] shrink-0">
                  <i
                    className={`fx-spin absolute inset-0 rounded-full border-[2.5px] border-[#e5e7eb] border-t-accent transition-opacity ${done ? "opacity-0" : ""}`}
                  />
                  <b
                    className={`absolute inset-0 flex items-center justify-center rounded-full bg-[#22c55e] text-xs text-white transition-transform duration-300 ${done ? "scale-100" : "scale-0"}`}
                  >
                    ✓
                  </b>
                </span>
                {label}
                <small className="ml-auto text-xs font-semibold text-subtle">{when[i]}</small>
              </div>
            );
          })}
          <Foot label="Hours saved this month">
            <strong className={big}>{Math.round(14 * p)}</strong>
          </Foot>
        </>
      );
    },
  },
  "Your website": {
    top: "Google",
    Body: ({ p }) => (
      <>
        <div className="mt-1.5 rounded-xl bg-page/70 p-3">
          <div className="flex items-center gap-2 rounded-full bg-card px-3 py-2 text-[13px] shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-subtle" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            egg tarts near me
          </div>
          <div className="fx-hit mt-2.5 rounded-[10px] border-[1.5px] border-[#22c55e] bg-card px-3 py-2.5">
            <div className="text-[11px] font-bold text-ok">yourbusiness.com</div>
            <div className="text-[15px] font-extrabold text-[#1a4fb8]">Your Business · Cabadbaran City</div>
            <div className="text-xs text-muted">★★★★★ 4.9 · Open now · Order online</div>
          </div>
        </div>
        <div className="mt-2.5 flex items-center gap-3">
          <svg viewBox="0 0 54 54" className="size-[54px] -rotate-90" aria-hidden="true">
            <circle cx="27" cy="27" r="22" fill="none" stroke="var(--color-page)" strokeWidth="6" />
            <circle className="fx-ring" cx="27" cy="27" r="22" fill="none" stroke="#22c55e" strokeWidth="6" strokeLinecap="round" />
          </svg>
          <div className="text-[13px] font-semibold leading-snug text-muted">
            <strong className="text-[15px] text-ink">{Math.round(98 * p)} / 100 speed</strong>
            <br />
            Loads fast on any phone
          </div>
        </div>
      </>
    ),
  },
};

/** The fix card's app screen for one problem. Decorative: the fix sentence above it carries the meaning. */
export function FixScreen({ screen, example }: { screen: string; example: [string, string][] }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useOnScreen(ref, 0.3);
  const userPaused = usePausedMotion();
  const reduced = useReducedMotion();
  const still = reduced || userPaused || !visible;
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (still) return;
    const id = setInterval(() => setTick((t) => t + 1), 100);
    return () => clearInterval(id);
  }, [still]);

  const s = SCREENS[screen];
  if (!s) return null;
  // Reduced motion shows the finished picture.
  const step = reduced ? STEPS - 1 : tick % STEPS;
  const p = 1 - Math.pow(1 - Math.min(1, step / 20), 3); // 2 s ease-out count-up, then hold
  const { Body, top } = s;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative mt-auto overflow-hidden rounded-2xl bg-card text-ink shadow-[0_24px_50px_-24px_rgba(0,0,0,0.8)] ${still ? "motion-paused" : ""}`}
    >
      <div className="flex items-center gap-2 border-b border-page px-4 py-2.5">
        <span className="flex gap-1">
          <span className="size-2 rounded-full bg-strata" />
          <span className="size-2 rounded-full bg-strata" />
          <span className="size-2 rounded-full bg-strata" />
        </span>
        <span className="ml-1 truncate text-xs font-bold text-muted">{top}</span>
        <span className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-semibold text-subtle">
          <i className="size-[7px] rounded-full bg-[#22c55e]" />
          Example
        </span>
      </div>
      <div className="relative px-4 pt-1.5 pb-3">
        <Body example={example} p={p} step={step} />
      </div>
    </div>
  );
}
