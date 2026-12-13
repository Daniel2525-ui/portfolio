"use client";

import { motion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { MotionToggle } from "./motion-toggle";
import { TodayCard } from "./today-card";
import { useOnScreen, usePausedMotion, useReducedMotion } from "./use-motion";

// Hero visual: a messy customer chat (before) settling into one organized screen (after).
// The organized screen plays once; the chat, its pop-up notifications and the "handled" ticker
// loop while on screen. Animations live in globals.css (msg, dots, dot, typed, bump, chaos, calm,
// settle, tag, note, tick). With motion reduced, only the finished picture shows.

type Message = {
  from: string;
  tint: string;
  time: string;
  text: string | null;
  handled: string;
};

// Each message, and what the organized system did about it (shown on the "Today" card's ticker).
const MESSAGES: Message[] = [
  {
    from: "Maria",
    tint: "#fde68a",
    time: "9:41",
    text: "Is Dec 12 still available?",
    handled: "Showed Maria the open dates",
  },
  {
    from: "Joy",
    tint: "#bfdbfe",
    time: "9:42",
    text: "Sent na po payment",
    handled: "Payment from Joy matched",
  },
  {
    from: "Joy",
    tint: "#bfdbfe",
    time: "9:42",
    text: null,
    handled: "Receipt saved to Dec 12",
  },
  {
    from: "Ana",
    tint: "#fbcfe8",
    time: "9:44",
    text: "How much for 30 pax?",
    handled: "Sent Ana the price list",
  },
  {
    from: "Ben",
    tint: "#bbf7d0",
    time: "9:45",
    text: "Hello?? still open po?",
    handled: "Replied with today's hours",
  },
];

// Timeline, in seconds. Typing runs at a comfortable reading pace, so visitors can follow each message.
const FIRST_MSG = 0.3;
const DOTS = 0.5; // "typing…" shows this long before the text types out
const PER_CHAR = 0.035; // typing speed, roughly 28 characters a second
const PHOTO = 0.5; // the photo just pops in
const READ = 0.5; // pause after each message before the next one starts

// When each message starts, how long it types for, and when it is fully readable.
const SCHEDULE = MESSAGES.reduce<{ start: number; typing: number; landed: number }[]>((acc, m) => {
  const prev = acc.at(-1);
  const start = prev ? prev.landed + READ : FIRST_MSG;
  const typing = m.text ? (m.text.length + m.time.length + 1) * PER_CHAR : 0;
  const landed = start + (m.text ? DOTS + typing : PHOTO);
  return [...acc, { start, typing, landed }];
}, []);

// The organized screen arrives after the second message rather than waiting for the whole chat.
const CALM = SCHEDULE[1].landed + 0.3;

// Chat loop: after the last message is typed, hold, fade the messages out, then type them again.
const LAST_TYPED = SCHEDULE.at(-1)!.landed;
const HOLD = 2.5;
const FADE = 0.4;

// "New message" pop-ups around the chat: position and which message they arrive with.
const NOTES: { className: string; at: number }[] = [
  { className: "-right-3 top-10", at: SCHEDULE[1].start + 0.2 },
  {
    className: "-left-4 top-[150px] sm:top-[46%]",
    at: SCHEDULE[3].start + 0.2,
  },
  { className: "left-[34%] top-16 sm:top-[18%]", at: SCHEDULE[4].start + 0.4 },
];

const at = (s: number): CSSProperties => ({
  animationDelay: `${s.toFixed(2)}s`,
});

function Avatar({ name, tint }: { name: string; tint: string }) {
  return (
    <span
      aria-hidden="true"
      className="flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold text-ink"
      style={{ background: tint }}
    >
      {name[0]}
    </span>
  );
}

export function ChaosToCalm() {
  const ref = useRef<HTMLDivElement>(null);
  // -1 → 1 as the visual scrolls through the screen; the two cards move against each other by it.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const parallax = useTransform(scrollYProgress, [0, 1], [1, -1]);
  const visible = useOnScreen(ref, 0.3);
  const reduced = useReducedMotion();
  const userPaused = usePausedMotion();
  const paused = !visible || userPaused;
  const [cycle, setCycle] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (paused || reduced) return;
    const fadeAt = (LAST_TYPED + HOLD) * 1000;
    const fade = setTimeout(() => setFading(true), fadeAt);
    const restart = setTimeout(
      () => {
        setFading(false);
        setCycle((c) => c + 1); // new keys remount the looping parts, which replays their animations
      },
      fadeAt + FADE * 1000,
    );
    return () => {
      clearTimeout(fade);
      clearTimeout(restart);
    };
  }, [cycle, paused, reduced]);

  return (
    <div className="flex flex-col items-center gap-3">
      <motion.div
        ref={ref}
        role="img"
        aria-label="A busy chat full of customer questions and payment screenshots becomes one organized screen. It steps through the week day by day, showing each day's bookings and takings, and marks a customer's payment as paid the moment it arrives."
        className={`relative mx-auto flex w-full max-w-[460px] flex-col items-center gap-2 sm:block sm:h-[560px] ${paused ? "motion-paused" : ""}`}
        style={reduced ? undefined : ({ "--p": parallax } as MotionStyle)}
      >
        {/* Faint dot grid so the cards sit on a surface; fades out toward the edges. */}
        <div
          aria-hidden="true"
          className="absolute -inset-6 bg-[radial-gradient(var(--color-grain)_1px,transparent_1.2px)] bg-[length:18px_18px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]"
        />

        <div
          className="chaos relative flex w-full max-w-[340px] -rotate-2 flex-col self-start sm:[transform:translateY(calc(var(--p,0)*40px))] sm:absolute sm:left-0 sm:top-0 sm:w-[70%] sm:max-w-[300px] sm:-rotate-[4deg] gap-2 rounded-[20px] border border-edge bg-card p-3.5 shadow-[0_24px_50px_-30px_rgba(20,30,40,0.4)]"
          style={at(CALM)}
        >
          <div className="flex items-center justify-between border-b border-page px-1 pb-2 pt-0.5">
            <span className="text-[13px] font-bold">Messages</span>
            <span
              key={cycle}
              className="bump rounded-full bg-alert px-2 py-0.5 text-[11px] font-extrabold text-white"
              style={{
                // One bump each time a message lands.
                animationName: SCHEDULE.map(() => "bump").join(","),
                animationDelay: SCHEDULE.map((t) => `${t.landed.toFixed(2)}s`).join(","),
                animationDuration: "0.4s",
              }}
            >
              27 unread
            </span>
          </div>
          <div
            key={cycle}
            className={`flex flex-col gap-2 transition-opacity ${fading ? "opacity-0" : ""}`}
            style={{ transitionDuration: `${FADE}s` }}
          >
            {MESSAGES.map((m, i) => {
              const { start, typing } = SCHEDULE[i];
              return (
                <div key={i} className="msg flex items-end gap-1.5" style={at(start)}>
                  <Avatar name={m.from} tint={m.tint} />
                  <div className="flex min-w-0 flex-col">
                    {m.text ? (
                      <span className="relative self-start rounded-[14px_14px_14px_4px] bg-page px-3 py-1.5 text-[13px]">
                        <span
                          aria-hidden="true"
                          className="dots absolute inset-0 flex items-center gap-1 px-3"
                          style={{
                            ...at(start),
                            animationDuration: `${DOTS}s`,
                          }}
                        >
                          {[0, 1, 2].map((d) => (
                            <span
                              key={d}
                              className="dot size-1.5 rounded-full bg-subtle"
                              style={{
                                ...at(start + d * 0.1),
                                animationDuration: `${DOTS}s`,
                              }}
                            />
                          ))}
                        </span>
                        <span
                          className="typed inline-block"
                          style={
                            {
                              ...at(start + DOTS),
                              animationDuration: `${typing}s`,
                              "--chars": m.text.length + m.time.length + 1,
                            } as CSSProperties
                          }
                        >
                          {m.text}
                          <span className="ml-1.5 text-[11px] text-subtle">{m.time}</span>
                        </span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-2 self-start rounded-[14px_14px_14px_4px] bg-page p-1.5 text-xs text-muted">
                        {/* A GCash payment screenshot: blue tile with a GCash-style "G" (open ring, crossbar and signal waves). */}
                        <span className="flex h-[30px] w-10 items-center justify-center rounded-lg bg-[#007dfe]">
                          <svg
                            viewBox="0 0 24 24"
                            className="size-[22px]"
                            fill="none"
                            stroke="white"
                            strokeLinecap="round"
                          >
                            <path d="M18.4 7.2A8 8 0 1 0 20 12h-7.5" strokeWidth="2.6" />
                            <path d="M9.6 9.6a3.4 3.4 0 0 0 0 4.8M7.4 7.4a6.5 6.5 0 0 0 0 9.2" strokeWidth="1.6" />
                          </svg>
                        </span>
                        IMG_2041.jpg
                        <span className="text-[11px] text-subtle">{m.time}</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pop-up notifications that add to the pile, then drift away. */}
        {NOTES.map((n, i) => (
          <span
            key={`${cycle}-${i}`}
            aria-hidden="true"
            className={`note absolute z-10 flex items-center gap-1.5 rounded-full border border-edge bg-card px-2.5 py-1 text-[11px] font-bold text-ink shadow-[0_8px_18px_-10px_rgba(20,30,40,0.45)] ${n.className}`}
            style={at(n.at)}
          >
            <span className="size-1.5 rounded-full bg-alert" />
            New message
          </span>
        ))}

        <span
          aria-hidden="true"
          className="calm relative z-10 sm:absolute sm:left-[16%] sm:top-[72%]"
          style={at(CALM - 0.25)}
        >
          {/* Keeps nudging toward the organized screen, like it is pointing at it: down on phones, right above. */}
          <span
            className="nudge flex size-[52px] items-center justify-center rounded-full bg-accent text-white shadow-[0_10px_20px_-10px_rgba(20,20,20,0.45)] [--nudge-x:0px] [--nudge-y:8px] sm:[--nudge-x:9px] sm:[--nudge-y:0px]"
            style={at(CALM + 0.5)}
          >
            <svg
              viewBox="0 0 24 24"
              className="size-6 rotate-90 sm:rotate-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </span>

        <TodayCard
          enterAt={CALM}
          paused={paused}
          reduced={reduced}
          className="calm relative flex w-full max-w-[330px] rotate-1 flex-col sm:[transform:translateY(calc(var(--p,0)*-50px))] gap-3 self-end rounded-[22px] bg-rock p-4 text-rock-text shadow-[0_30px_60px_-28px_rgba(20,20,20,0.6)] sm:absolute sm:bottom-0 sm:right-0 sm:w-[68%] sm:max-w-[310px] sm:rotate-2"
        >
          {/* What the system just did with each incoming message, in step with the chat. */}
          <div className="settle flex flex-col gap-1" style={at(CALM + 1.2)}>
            <span className="flex items-baseline justify-between gap-2 text-[11px] font-bold">
              <span className="uppercase tracking-[0.1em] text-rock-muted">Handled automatically</span>
              <span className="shrink-0 text-ok-bright">0 waiting</span>
            </span>
            <div key={cycle} className="relative h-7 overflow-hidden rounded-lg bg-rock-raised">
              {/* Last loop's final action stays put until the first new one slides over it. */}
              <span className="absolute inset-0 flex items-center gap-2 px-2.5 text-[12px] font-semibold text-white">
                <span aria-hidden="true" className="text-ok-bright">
                  ✓
                </span>
                {MESSAGES.at(-1)!.handled}
              </span>
              {MESSAGES.map((m, i) => (
                <span
                  key={i}
                  className="tick absolute inset-0 flex items-center gap-2 bg-rock-raised px-2.5 text-[12px] font-semibold text-white"
                  style={at(SCHEDULE[i].landed - 0.2)}
                >
                  <span aria-hidden="true" className="text-ok-bright">
                    ✓
                  </span>
                  {m.handled}
                </span>
              ))}
            </div>
          </div>
        </TodayCard>
      </motion.div>
      <MotionToggle className="self-end" />
    </div>
  );
}
