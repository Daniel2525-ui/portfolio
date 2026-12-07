"use client";

import { toggleMotion, usePausedMotion, useReducedMotion } from "./use-motion";

/** Pause / play button for the looping animations. Hidden when the device already asks for less motion.
 *  tone="light" is for coloured backgrounds such as the orange contact banner. */
export function MotionToggle({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const paused = usePausedMotion();
  const reduced = useReducedMotion();
  if (reduced) return null;

  return (
    <button
      type="button"
      onClick={toggleMotion}
      className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-semibold transition-colors ${
        tone === "light" ? "text-[#fff1e8] hover:text-white" : "text-muted hover:text-ink"
      } ${className}`}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="currentColor">
        {paused ? <path d="M8 5.5v13l10.5-6.5z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
      </svg>
      {paused ? "Play animation" : "Pause animation"}
    </button>
  );
}
