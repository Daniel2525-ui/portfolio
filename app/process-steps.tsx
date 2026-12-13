"use client";

import Image from "next/image";
import { motion, useMotionValueEvent, useScroll, type MotionStyle } from "motion/react";
import { useRef, useState } from "react";
import { useReducedMotion } from "./use-motion";

// A small picture of what each step looks like for the owner. Sample text, decorative.
const bubble = "rounded-[12px] px-2.5 py-1.5 text-[12px] leading-snug";
// One chat line: the client ("C") on the left, me with my photo on the right.
function ChatRow({ me, text }: { me: boolean; text: string }) {
  return (
    <div className={`flex items-end gap-1.5 ${me ? "flex-row-reverse" : ""}`}>
      {me ? (
        <Image
          src="/daniel.png"
          alt=""
          width={22}
          height={22}
          className="size-[22px] shrink-0 rounded-full object-cover"
        />
      ) : (
        <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#fde68a] text-[11px] font-extrabold text-ink">
          C
        </span>
      )}
      <span
        className={`${bubble} ${me ? "rounded-br-[4px] bg-rock text-rock-text" : "rounded-bl-[4px] bg-page text-ink"}`}
      >
        {text}
      </span>
    </div>
  );
}

const PREVIEWS = [
  <div key="talk" className="flex flex-col gap-1.5">
    {[
      { me: false, text: "We get “available pa?” all day." },
      { me: true, text: "Walk me through a normal day." },
      { me: false, text: "Sure! It starts at 7…" },
    ].map((m) => (
      <ChatRow key={m.text} {...m} />
    ))}
  </div>,
  <div key="build" className="flex flex-col gap-2">
    <div className="flex items-center gap-2 text-[12px]">
      <span className="font-semibold text-ink">Working version</span>
      <span className="ml-auto rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-bold text-accent-deep">
        Draft 2
      </span>
    </div>
    <div className="flex gap-1">
      <span className="h-1.5 flex-[3] rounded-full bg-accent" />
      <span className="h-1.5 flex-1 rounded-full bg-strata" />
    </div>
    <ChatRow me={false} text="Can we add GCash payments?" />
    <ChatRow me text="Done, it’s added ✓" />
  </div>,
  <div key="launch" className="flex flex-col gap-2 text-[12px]">
    <div className="flex items-center gap-2">
      <span className="size-2 rounded-full bg-live" />
      <span className="font-semibold text-ink">Live</span>
      <span className="ml-auto truncate text-subtle">yourbusiness.com</span>
    </div>
    {["Team shown how to use it", "Support after launch"].map((t) => (
      <span key={t} className="flex items-center justify-between gap-2 border-t border-page pt-2 text-ink">
        {t}
        <span className="rounded-full bg-ok-soft px-2 py-0.5 text-[11px] font-bold text-ok">✓</span>
      </span>
    ))}
  </div>,
];

export function ProcessSteps({ steps }: { steps: { title: string; text: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const last = steps.length - 1;
  const reduced = useReducedMotion();
  // 0 → 1 as the list scrolls up through the screen. Drives the orange line through a CSS variable.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const [reached, setReached] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => setReached(Math.floor(p * last + 0.02)));

  const shown = reduced ? last : reached;
  const style = { "--p": reduced ? 1 : scrollYProgress } as MotionStyle;

  return (
    <motion.ol
      ref={ref}
      style={style}
      className="relative grid gap-8 text-[15px] leading-[1.6] text-muted sm:grid-cols-3 sm:gap-6"
    >
      {/* Track from the centre of the first circle to the centre of the last, with an orange fill that grows along it. */}
      <span
        aria-hidden="true"
        className="absolute left-7 right-[calc(33.333%-44px)] top-[27px] hidden h-0.5 bg-strata sm:block"
      >
        <span className="block h-full origin-left bg-accent [scale:var(--p)_1]" />
      </span>
      {steps.map((s, i) => {
        const filled = i <= shown;
        return (
          <li key={s.title} className="relative flex gap-4 sm:flex-col sm:gap-2.5">
            {/* Phones: a vertical segment from this circle's centre down to the next one (the list's 32px gap included). */}
            {i < last && (
              <span
                aria-hidden="true"
                className="absolute left-[27px] top-7 h-[calc(100%+32px)] w-0.5 bg-strata sm:hidden"
              >
                <span
                  className="block h-full origin-top bg-accent"
                  style={{ scale: `1 clamp(0, calc(var(--p) * ${last} - ${i}), 1)` }}
                />
              </span>
            )}
            <span
              aria-hidden="true"
              className={`relative flex size-14 shrink-0 items-center justify-center rounded-full border-2 font-display text-[22px] font-extrabold transition-[background-color,border-color,color] duration-300 motion-reduce:transition-none ${
                filled ? "border-accent bg-accent text-white" : "border-strata bg-card text-muted"
              } ${filled && i > 0 ? "motion-safe:animate-[pop_0.4s_ease-out_both]" : ""}`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            {/* Beside the circle on phones (the line runs down the circle column), below it from tablet up. */}
            <div className="flex min-w-0 flex-1 flex-col gap-1.5 pt-3 sm:gap-2.5 sm:pt-0">
              <strong className="text-[19px] text-ink">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </strong>
              {s.text}
              {PREVIEWS[i] && (
                <div
                  aria-hidden="true"
                  className={`mt-2 rounded-2xl border border-edge bg-card p-3.5 transition-[opacity,translate] duration-500 motion-reduce:transition-none sm:mt-auto ${
                    filled ? "opacity-100" : "translate-y-1 opacity-45"
                  }`}
                >
                  {PREVIEWS[i]}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </motion.ol>
  );
}
