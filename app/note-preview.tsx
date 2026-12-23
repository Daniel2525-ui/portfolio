"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { BrandMark } from "./brand-mark";
import { ACCENT, at, Box, ROCK, Scene, useStill } from "./scene-kit";

export type Note = { name: string; business: string; task: string; reach: string };
export const EMPTY_NOTE: Note = { name: "", business: "", task: "", reach: "" };

const CREAM = "#fde8c8";

// One sample message and picture per kind of business in the form. The names are made up.
const SAMPLES: { kind: string; note: Note; art: ReactNode }[] = [
  {
    kind: "Food",
    note: { name: "Maria Santos", business: "Lola’s Bakeshop", task: "Writing down cake orders from chat", reach: "maria@example.com" },
    art: (
      <g className="sc-bob">
        <path d="M66 40h78v22H66z" fill="#fbd3bd" />
        <path d="M66 40q10 14 20 0 10 14 20 0 10 14 19 0 10 14 19 0v-8H66z" fill="#fff" />
        <path d="M48 62h114v42H48z" fill={CREAM} />
        <path d="M48 62q12 16 23 0 12 16 23 0 12 16 23 0 12 16 23 0 11 16 22 0v-6H48z" fill={ROCK} />
        <path d="M105 14v18" stroke="#fff" strokeWidth="5" />
        <circle className="sc-pulse" cx="105" cy="10" r="6" fill="#ffd98a" />
      </g>
    ),
  },
  {
    kind: "Lodging & events",
    note: { name: "Joy Ramos", business: "Casa Ramos", task: "Checking which rooms are free, all day", reach: "joy@example.com" },
    art: (
      <>
        <path d="M40 46 105 8l65 38z" fill={ROCK} />
        <path d="M52 46h106v58H52z" fill={CREAM} />
        {[62, 92, 122].map((x, i) => (
          <rect key={x} className="lv-window" style={at(i * 0.6)} x={x} y="58" width="24" height="24" rx="3" fill="#ffd98a" />
        ))}
      </>
    ),
  },
  {
    kind: "Retail",
    note: { name: "Ben Cruz", business: "Cruz Hardware", task: "Counting stock by hand every night", reach: "ben@example.com" },
    art: [
      { x: 44, y: 62, gone: 0 },
      { x: 65, y: 18, gone: 1 },
      { x: 86, y: 62, gone: 2 },
      { x: 107, y: 18, gone: 3 },
      { x: 128, y: 62, gone: 4 },
    ].map(({ x, y, gone }) => (
      <g key={gone} className={`sc-gone${gone}`}>
        <Box x={x} y={y} w={38} h={42} r={5} fill={y === 18 ? "#fff" : CREAM} />
        <Box x={x + 14} y={y} w={10} h={42} r={0} fill={y === 18 ? "#fbd3bd" : "#e3bf8e"} />
      </g>
    )),
  },
  {
    kind: "Booking",
    note: { name: "Ana Lim", business: "Lim Dental Clinic", task: "Moving appointments around in a notebook", reach: "0912 345 6789" },
    art: (
      <>
        <Box x={48} y={18} w={114} h={92} r={12} />
        <path d="M48 40V30a12 12 0 0 1 12-12h90a12 12 0 0 1 12 12v10z" fill={ROCK} />
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} className={i === 1 || i === 6 ? "sc-pulse" : undefined}>
            <Box x={58 + (i % 4) * 25} y={48 + (i >> 2) * 25} w={19} h={19} r={5} fill={i === 1 || i === 6 ? ACCENT : "#f4f1ec"} />
          </g>
        ))}
      </>
    ),
  },
  {
    kind: "Other",
    note: { name: "Leo Tan", business: "Tan Car Wash", task: "Adding up the day’s sales by hand", reach: "leo@example.com" },
    art: (
      <>
        <g className="sc-bob">
          <path d="M42 72q4-14 18-14l14-22h48l18 22q24 0 24 18v14H42z" fill={CREAM} />
          <path d="M80 42h16v16H70zM102 42h16l13 16h-29z" fill={ROCK} />
        </g>
        <circle cx="70" cy="92" r="12" fill={ROCK} />
        <circle cx="136" cy="92" r="12" fill={ROCK} />
        {[
          [50, 30],
          [158, 26],
          [34, 56],
        ].map(([x, y], i) => (
          <circle key={x} className="sc-dot" style={at(i * 0.3)} cx={x} cy={y} r="6" fill="#fff" />
        ))}
      </>
    ),
  },
];

const KEY_MS = 55;
const HOLD = 45; // keystrokes to wait on a finished message before the next one

/** The visitor's own words, or grey sample text until they type. New words flash orange once. */
function Words({ value, sample }: { value: string; sample: string }) {
  const filled = value.trim() !== "";
  return (
    <motion.span
      key={String(filled)}
      className={`rounded [overflow-wrap:anywhere] ${filled ? "font-semibold text-white" : "text-rock-muted"}`}
      initial={filled ? { backgroundColor: "rgba(194, 65, 12, 1)" } : false}
      animate={{ backgroundColor: "rgba(194, 65, 12, 0)" }}
      transition={{ duration: 0.9, ease: "easeOut" }}
    >
      {filled ? value : sample}
    </motion.span>
  );
}

const EASE = [0.16, 1, 0.3, 1] as const;
const card = "rounded-2xl bg-rock p-5 shadow-[0_20px_40px_-28px_rgba(20,20,20,0.6)]";

/** The message as I will read it, written while the form is filled in. Until then it types sample messages, one kind
    of business at a time, or the kind picked in the form. On send it folds, a paper plane leaves, and a thank-you takes
    its place. Hidden from screen readers: the form and toast already say all of it. */
export function NotePreview({
  note,
  kind,
  sentBy,
  className,
}: {
  note: Note;
  kind: string | null;
  sentBy: string | null;
  className: string;
}) {
  const { ref, still, reduced } = useStill();
  const [auto, setAuto] = useState({ i: 0, typed: 0 });
  const started = Object.values(note).some((v) => v.trim() !== "");
  const idle = !started && sentBy === null;
  const picked = kind === null ? null : SAMPLES.findIndex((s) => s.kind === kind);

  useEffect(() => {
    if (still || !idle) return;
    const id = setInterval(
      () =>
        setAuto(({ i, typed }) => {
          if (picked !== null && picked !== i) return { i: picked, typed: 0 };
          if (typed < SAMPLES[i].note.task.length + HOLD) return { i, typed: typed + 1 };
          return { i: picked ?? (i + 1) % SAMPLES.length, typed: 0 };
        }),
      KEY_MS,
    );
    return () => clearInterval(id);
  }, [still, idle, picked]);

  const index = picked ?? auto.i;
  const { note: sample, art } = SAMPLES[index];
  const typing = idle && !reduced;
  const task = typing ? sample.task.slice(0, index === auto.i ? auto.typed : 0) : sample.task;

  return (
    <div ref={ref} aria-hidden="true" className={`relative min-h-[330px] ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        {sentBy === null ? (
          <motion.div key="note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit="sent">
            <motion.div variants={{ sent: { opacity: 0, transition: { duration: 0.2 } } }}>
              <Scene key={index} w={210} h={104} className="lv-enter -mb-1.5 ml-5 w-[210px]">
                {art}
              </Scene>
            </motion.div>
            <motion.div
              className={`relative flex min-h-[226px] flex-col gap-3 ${card}`}
              variants={{
                sent: reduced
                  ? { opacity: 0, transition: { duration: 0.2 } }
                  : {
                      clipPath: ["inset(0% 0% 0% 0% round 16px)", "inset(0% 0% 72% 0% round 16px)"],
                      scale: 0.55,
                      opacity: 0,
                      transition: { duration: 0.6, ease: EASE },
                    },
              }}
            >
              <div className="flex items-center gap-3">
                <BrandMark className="size-9 shrink-0" />
                <p className="text-sm font-semibold text-white">Your message to Wisdom Builds</p>
              </div>
              <div className="flex flex-col gap-2 text-[15px] leading-relaxed text-rock-text">
                <p className="line-clamp-3">
                  Hi, I’m <Words value={note.name} sample={sample.name} /> from <Words value={note.business} sample={sample.business} />.
                </p>
                <p className="line-clamp-5">
                  What takes up most of my time: <Words value={note.task} sample={task} />
                  {typing && <span className="sc-blink ml-0.5 inline-block h-[1em] w-0.5 bg-rock-accent align-[-2px]" />}
                </p>
                <p className="line-clamp-2">
                  Reach me at <Words value={note.reach} sample={sample.reach} />
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="sent"
            className={`flex flex-col gap-3 ${card}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: reduced ? 0 : 0.7, ease: EASE } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          >
            <BrandMark className="size-9" />
            <p className="line-clamp-3 font-display text-2xl font-extrabold leading-tight tracking-[-0.02em] text-white [overflow-wrap:anywhere]">
              Thank you, {sentBy}.
            </p>
            <p className="text-[15px] text-rock-text">I’ll reply within one working day.</p>
          </motion.div>
        )}
      </AnimatePresence>
      {sentBy !== null && !reduced && (
        <svg viewBox="0 0 76 60" className="lv-plane pointer-events-none absolute left-[30%] top-[120px] w-[76px]">
          <path d="M2 28 74 2 52 56 32 38z" fill="#fff" />
          <path d="M74 2 32 38v18l9-11z" fill="#fbd3bd" />
        </svg>
      )}
    </div>
  );
}
