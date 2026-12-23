"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { useOnScreen, usePausedMotion, useReducedMotion } from "./use-motion";

// Shared pieces for the drawn scenes outside Solutions (work, steps, questions, contact).
// Motion lives in globals.css (the sc-*, fx-* and lv-* classes).

export const ACCENT = "var(--color-accent)";
export const ROCK = "var(--color-rock)";
export const MUTED = "#6a6d74";
export const SHADOW = "url(#kit-shadow)";

export const at = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

/** `still` is true while the visitor can't see the element, has paused animation, or asked for less motion. */
export function useStill() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useOnScreen(ref, 0.2);
  const paused = usePausedMotion();
  const reduced = useReducedMotion();
  return { ref, still: reduced || paused || !visible, reduced };
}

export function T({
  x,
  y,
  children,
  size = 13,
  w = 600,
  fill = "var(--color-ink)",
  anchor,
  hand,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  w?: number;
  fill?: string;
  anchor?: "middle" | "end";
  hand?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={w}
      fill={fill}
      textAnchor={anchor}
      style={hand ? { fontFamily: "var(--font-caveat), cursive" } : undefined}
    >
      {children}
    </text>
  );
}

/** A rounded box. `lift` gives it the soft shadow. */
export function Box({ x, y, w, h, r, fill = "#fff", lift }: { x: number; y: number; w: number; h: number; r: number; fill?: string; lift?: boolean }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} filter={lift ? SHADOW : undefined} />;
}

export function Mark({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 32 32">
      <rect width="32" height="32" rx="8" fill={ACCENT} />
      <path d="M15 9.6 6.8 14.2v10.4l8.2-3.6zM17 9.6l8.2 4.6v10.4L17 21z" fill="#fff" />
    </svg>
  );
}

/** A chat bubble that pops in. Mine ("me") ends at x and is dark; the visitor's starts at x. */
export function Bubble({ x, y, text, me, delay = 0, dark = ROCK }: { x: number; y: number; text: string; me?: boolean; delay?: number; dark?: string }) {
  const w = text.length * 7 + 26;
  const left = me ? x - w : x;
  return (
    <g className="sc-pop" style={at(delay)}>
      <Box x={left} y={y} w={w} h={32} r={14} fill={me ? dark : "#fff"} lift />
      <T x={left + 13} y={y + 21} fill={me ? "var(--color-rock-text)" : "var(--color-ink)"}>
        {text}
      </T>
    </g>
  );
}

/** A decorative drawing that only moves while it is on screen. */
export function Scene({ w, h, className = "", children }: { w: number; h: number; className?: string; children: ReactNode }) {
  const { ref, still } = useStill();
  return (
    <div ref={ref} aria-hidden="true" className={`${className} ${still ? "motion-paused" : ""}`}>
      <svg viewBox={`0 0 ${w} ${h}`} className="sc-scene block w-full">
        <defs>
          <filter id="kit-shadow" x="-20%" y="-20%" width="140%" height="160%">
            <feDropShadow dx="0" dy="8" stdDeviation="9" floodColor={ROCK} floodOpacity=".16" />
          </filter>
        </defs>
        {children}
      </svg>
    </div>
  );
}
