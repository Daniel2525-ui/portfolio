"use client";

import { motion, useMotionValueEvent, useScroll, type MotionStyle } from "motion/react";
import { useRef, useState, type ReactNode } from "react";
import { ACCENT, at, Box, Bubble, Mark, MUTED, ROCK, Scene, SHADOW, T } from "./scene-kit";
import { wash, washCard } from "./scene-styles";
import { useReducedMotion } from "./use-motion";

// A picture of what each step looks like for the owner. Sample text, decorative.
function Client({ y }: { y: number }) {
  return (
    <>
      <circle cx="24" cy={y} r="13" fill="#fde68a" />
      <T x={24} y={y + 5} size={12} w={800} anchor="middle">
        C
      </T>
    </>
  );
}

const SCENES: { tint: string; art: ReactNode }[] = [
  {
    tint: "#fde3d3",
    art: (
      <>
        <Client y={38} />
        <Bubble x={44} y={20} text="“Available pa?” all day." />
        <Mark x={254} y={66} size={26} />
        <Bubble x={246} y={64} text="Walk me through a day." me delay={1} />
        <Client y={124} />
        <Bubble x={44} y={108} text="Sure! It starts at 7…" delay={2} />
        <Box x={44} y={154} w={60} h={30} r={15} lift />
        {[0, 1, 2].map((i) => (
          <circle key={i} className="sc-dot" style={at(i * 0.15)} cx={62 + i * 12} cy="169" r="4" fill={MUTED} />
        ))}
        <g transform="rotate(-4 200 184)" filter={SHADOW}>
          <Box x={126} y={152} w={150} h={62} r={8} fill="#ffe873" />
          <T x={138} y={178} hand size={19} fill="#5c4a0a">
            answering chats:
          </T>
          <T x={138} y={201} hand size={20} w={700} fill="#5c4a0a">
            3 hours a day
          </T>
        </g>
      </>
    ),
  },
  {
    tint: "#dde9f7",
    art: (
      <>
        <Box x={22} y={16} w={246} h={230} r={16} lift />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={40 + i * 12} cy="34" r="4" fill="var(--color-strata)" />
        ))}
        <Box x={178} y={24} w={76} h={20} r={10} fill="var(--color-accent-soft)" />
        <T x={216} y={38} size={11} w={800} fill="var(--color-accent-deep)" anchor="middle">
          Draft 2
        </T>
        <g className="lv-build">
          <Box x={36} y={54} w={218} h={44} r={9} fill="#1e4f8a" />
          <Box x={50} y={68} w={90} h={8} r={4} />
          <Box x={50} y={82} w={56} h={6} r={3} fill="#9cc0ec" />
        </g>
        {[0, 1, 2].map((i) => (
          <g key={i} className="lv-build" style={at(0.5 + i * 0.35)}>
            <Box x={36 + i * 75} y={108} w={68} h={54} r={9} fill="#dde9f7" />
            <Box x={46 + i * 75} y={142} w={34} h={6} r={3} fill="#9cc0ec" />
          </g>
        ))}
        <g className="lv-build" style={at(1.8)}>
          <Box x={36} y={172} w={218} h={34} r={10} fill={ACCENT} />
          <T x={145} y={194} w={800} fill="#fff" anchor="middle">
            Pay with GCash
          </T>
        </g>
        <path className="sc-bob" d="M208 186v26l7-6 5 11 6-3-5-10 9-1z" fill={ROCK} stroke="#fff" strokeWidth="2" />
      </>
    ),
  },
  {
    tint: "#d3efda",
    art: (
      <>
        <Box x={76} y={14} w={138} h={240} r={24} fill={ROCK} lift />
        <Box x={84} y={22} w={122} h={230} r={17} />
        <circle className="sc-ring" cx="106" cy="46" r="6" fill="#4ade80" />
        <circle cx="106" cy="46" r="6" fill="#22c55e" />
        <T x={119} y={51} size={14} w={800}>
          Live
        </T>
        <Box x={96} y={64} w={98} h={46} r={9} fill="var(--color-ok)" />
        <T x={145} y={92} size={12} w={800} fill="#fff" anchor="middle">
          Your business
        </T>
        <Box x={96} y={118} w={46} h={40} r={8} fill="#dff3e4" />
        <Box x={148} y={118} w={46} h={40} r={8} fill="#dff3e4" />
        {[
          { x: 12, y: 120, text: "New booking", dot: "#22c55e", d: 0.2 },
          { x: 122, y: 166, text: "Team trained", dot: ACCENT, d: 1.3 },
        ].map((n) => (
          <g key={n.text} className="sc-pop" style={at(n.d)}>
            <Box x={n.x} y={n.y} w={156} h={36} r={13} lift />
            <circle cx={n.x + 20} cy={n.y + 18} r="9" fill={n.dot} />
            <T x={n.x + 20} y={n.y + 22} size={11} w={800} fill="#fff" anchor="middle">
              ✓
            </T>
            <T x={n.x + 36} y={n.y + 23} w={700}>
              {n.text}
            </T>
          </g>
        ))}
      </>
    ),
  },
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
    <motion.ol ref={ref} style={style} className="relative grid gap-4 text-[15px] leading-[1.6] text-muted @2xl:grid-cols-3">
      {/* Side by side only: from the centre of the first circle to the centre of the last, filling as you scroll. */}
      <span aria-hidden="true" className="absolute left-[52px] right-[calc(33.333%-63px)] top-[51px] z-[1] hidden h-0.5 bg-strata @2xl:block">
        <span className="block h-full origin-left bg-accent [scale:var(--p)_1]" />
      </span>
      {steps.map((s, i) => {
        const filled = i <= shown;
        return (
          <li key={s.title} className={`${washCard} flex flex-col`} style={wash(SCENES[i]?.tint ?? "#fff")}>
            <div className="flex flex-col gap-1 px-6 pt-6">
              <span
                aria-hidden="true"
                className={`relative z-[2] mb-3 flex size-14 items-center justify-center rounded-full border-2 font-display text-[22px] font-extrabold shadow-[0_0_0_8px_var(--color-card)] transition-[background-color,border-color,color] duration-300 motion-reduce:transition-none ${
                  filled ? "border-accent bg-accent text-white" : "border-strata bg-card text-muted"
                } ${filled && i > 0 ? "motion-safe:animate-[pop_0.4s_ease-out_both]" : ""}`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <strong className="text-xl text-ink">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </strong>
              {s.text}
            </div>
            {SCENES[i] && (
              <Scene w={290} h={230} className="mx-auto mt-auto w-full max-w-[380px] pt-4">
                {SCENES[i].art}
              </Scene>
            )}
          </li>
        );
      })}
    </motion.ol>
  );
}
