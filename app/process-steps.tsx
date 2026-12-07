"use client";

import { useEffect, useRef, useState } from "react";
import { useOnScreen, useReducedMotion } from "./use-motion";

const STEP_MS = 900; // time for the line to travel from one step to the next
const HOLD_MS = 1500; // pause on the last step before starting again
const RESTART_MS = 400; // pause on the first step after resetting

export function ProcessSteps({ steps }: { steps: { title: string; text: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const last = steps.length - 1;
  // `stage` is the step the line is heading to; 0 means reset to the first step.
  const [stage, setStage] = useState(0);
  const visible = useOnScreen(ref);
  const reduced = useReducedMotion();

  // Loops 1 → 2 → 3 while on screen; pauses off screen.
  useEffect(() => {
    if (!visible || reduced) return;
    const wait = stage === 0 ? RESTART_MS : stage === last ? STEP_MS + HOLD_MS : STEP_MS;
    const timer = setTimeout(() => setStage((s) => (s >= last ? 0 : s + 1)), wait);
    return () => clearTimeout(timer);
  }, [stage, visible, reduced, last]);

  const shown = reduced ? last : stage;

  return (
    <ol ref={ref} className="relative grid gap-8 text-[15px] leading-[1.6] text-muted sm:grid-cols-3 sm:gap-6">
      {/* Track from the centre of the first circle to the centre of the last, with an orange fill that grows along it. */}
      <span
        aria-hidden="true"
        className="absolute left-7 right-[calc(33.333%-44px)] top-[27px] hidden h-0.5 bg-strata sm:block"
      >
        <span
          className="block h-full origin-left bg-accent"
          style={{
            scale: `${shown / last} 1`,
            // Grows one segment at a time; snaps back instantly on reset.
            transition: shown === 0 ? "none" : `scale ${STEP_MS}ms linear`,
          }}
        />
      </span>
      {steps.map((s, i) => {
        const filled = i <= shown;
        return (
          <li key={s.title} className="relative flex flex-col gap-2.5">
            <span
              aria-hidden="true"
              className={`flex size-14 items-center justify-center rounded-full border-2 font-display text-[22px] font-extrabold transition-[background-color,border-color,color] duration-300 motion-reduce:transition-none ${
                filled ? "border-accent bg-accent text-white" : "border-strata bg-card text-muted"
              } ${filled && i > 0 ? "motion-safe:animate-[pop_0.4s_ease-out_both]" : ""}`}
              // Fill as the line arrives, not when it sets off.
              style={filled && i > 0 && !reduced ? { transitionDelay: `${STEP_MS}ms`, animationDelay: `${STEP_MS}ms` } : undefined}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <strong className="text-[19px] text-ink">
              <span className="sr-only">Step {i + 1}: </span>
              {s.title}
            </strong>
            {s.text}
          </li>
        );
      })}
    </ol>
  );
}
