"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useOnScreen, useReducedMotion } from "./use-motion";

// Hero visual: a messy customer chat (before) settling into one organized screen (after).
// The organized screen plays once; the chat keeps typing new messages in a loop while on screen.
// Animations live in globals.css (msg, dots, dot, typed, bump, chaos, calm, settle, tag).
// With motion reduced, only the finished picture shows.

const MESSAGES = ["Is Dec 12 still available?", "Sent na po payment", null, "How much for 30 pax?", "Hello?? still open po?"];

const WEEK = [false, true, false, false, true, true, false]; // booked days

const BOOKINGS: [string, "Paid" | "Checking"][] = [
  ["Dec 12 · Santos family", "Paid"],
  ["Dec 14 · Event, 30 pax", "Paid"],
  ["Dec 20 · R. Cruz", "Checking"],
];

// Timeline, in seconds.
const FIRST_MSG = 0.25;
const MSG_GAP = 0.5; // a new message every half second
const DOTS = 0.35; // "typing…" shows this long before the text types out
const TYPE = 0.45; // time to type one message
const CALM = FIRST_MSG + MESSAGES.length * MSG_GAP + 0.1; // organized screen arrives after the last message

// Chat loop: after the last message is typed, hold, fade the messages out, then type them again.
const LAST_TYPED = FIRST_MSG + (MESSAGES.length - 1) * MSG_GAP + DOTS + TYPE;
const HOLD = 2;
const FADE = 0.4;

const at = (s: number): CSSProperties => ({ animationDelay: `${s.toFixed(2)}s` });

export function ChaosToCalm() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useOnScreen(ref, 0.3);
  const reduced = useReducedMotion();
  const [cycle, setCycle] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible || reduced) return;
    const fadeAt = (LAST_TYPED + HOLD) * 1000;
    const fade = setTimeout(() => setFading(true), fadeAt);
    const restart = setTimeout(() => {
      setFading(false);
      setCycle((c) => c + 1); // new key remounts the messages, which replays their animations
    }, fadeAt + FADE * 1000);
    return () => {
      clearTimeout(fade);
      clearTimeout(restart);
    };
  }, [cycle, visible, reduced]);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="A messy chat full of customer questions and payment screenshots becomes one organized screen with open dates, confirmed payments and a clear inbox."
      className="relative mx-auto h-[420px] w-full max-w-[460px] sm:h-[440px]"
    >
      <div
        className="chaos absolute left-0 top-0 flex w-[66%] max-w-[290px] -rotate-[4deg] flex-col gap-2 rounded-[20px] border border-edge bg-card p-3.5 shadow-[0_24px_50px_-30px_rgba(20,30,40,0.4)]"
        style={at(CALM)}
      >
        <div className="flex items-center justify-between border-b border-page px-1 pb-2 pt-0.5">
          <span className="text-[13px] font-bold">Messages</span>
          <span
            key={cycle}
            className="bump rounded-full bg-[#dc2626] px-2 py-0.5 text-[11px] font-extrabold text-white"
            style={{ ...at(FIRST_MSG + DOTS), animationDuration: `${MSG_GAP}s` }}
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
            const start = FIRST_MSG + i * MSG_GAP;
            return m ? (
              <span
                key={m}
                className="msg relative max-w-[85%] self-start rounded-[14px_14px_14px_4px] bg-page px-3 py-2 text-[13px]"
                style={at(start)}
              >
                <span
                  aria-hidden="true"
                  className="dots absolute inset-0 flex items-center gap-1 px-3"
                  style={{ ...at(start), animationDuration: `${DOTS}s` }}
                >
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="dot size-1.5 rounded-full bg-subtle"
                      style={{ ...at(start + d * 0.1), animationDuration: `${DOTS}s` }}
                    />
                  ))}
                </span>
                <span
                  className="typed inline-block"
                  style={{ ...at(start + DOTS), animationDuration: `${TYPE}s`, "--chars": m.length } as CSSProperties}
                >
                  {m}
                </span>
              </span>
            ) : (
              <span
                key="photo"
                className="msg flex items-center gap-2 self-start rounded-[14px_14px_14px_4px] bg-page p-1.5 text-xs text-muted"
                style={at(start)}
              >
                <span className="inline-block h-[34px] w-11 rounded-lg bg-gradient-to-br from-strata to-[#b9c0c6]" />
                IMG_2041.jpg
              </span>
            );
          })}
        </div>
      </div>

      <span
        aria-hidden="true"
        className="calm absolute left-[13%] top-[71%] flex size-[52px] items-center justify-center rounded-full bg-accent text-2xl font-bold text-white shadow-[0_10px_20px_-10px_rgba(20,20,20,0.45)]"
        style={at(CALM - 0.25)}
      >
        →
      </span>

      <div
        className="calm absolute bottom-0 right-0 flex w-[66%] max-w-[300px] rotate-2 flex-col gap-3 rounded-[22px] bg-rock p-4 text-rock-text shadow-[0_30px_60px_-28px_rgba(20,20,20,0.6)]"
        style={at(CALM)}
      >
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-bold text-white">Today</span>
          <span
            className="tag rounded-full bg-[#14532d] px-2 py-0.5 text-[11px] font-extrabold text-[#86efac]"
            style={at(CALM + 1.4)}
          >
            Inbox clear ✓
          </span>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {WEEK.map((booked, i) => (
            <span
              key={i}
              className={`settle h-[26px] rounded-md ${booked ? "bg-accent" : "bg-rock-raised"}`}
              style={at(CALM + 0.4 + i * 0.05)}
            />
          ))}
        </div>
        <ul className="rounded-[14px] bg-card px-3.5 py-1 text-ink">
          {BOOKINGS.map(([label, status], i) => (
            <li
              key={label}
              className="settle flex items-center justify-between gap-2 border-b border-page py-2.5 text-[13px] last:border-0"
              style={at(CALM + 0.65 + i * 0.2)}
            >
              <span className="font-semibold">{label}</span>
              <span
                className={`tag rounded-full px-2 py-0.5 text-[11px] font-bold ${
                  status === "Paid" ? "bg-[#dcfce7] text-[#166534]" : "bg-accent-soft text-accent-deep"
                }`}
                style={at(CALM + 0.9 + i * 0.2)}
              >
                {status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
