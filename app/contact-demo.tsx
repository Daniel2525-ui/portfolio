"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { useOnScreen, usePausedMotion, useReducedMotion } from "./use-motion";

// What a first message looks like, and the kind of reply it gets. Plays once when seen, then stays.
// Sample text; decorative for screen readers (the real call to action sits beside it).
const FIELDS = ["Lola’s Bakeshop", "Cakes and pastries, made to order", "Answering “available pa?” all day"];
const REPLY = "an order page that shows what’s available, so customers check on their own.";
const LABELS = ["Business name", "What you do", "Biggest time-waster"];

const PER_CHAR = 0.035;
const FIELD_GAP = 0.45; // pause between finishing one answer and starting the next
const SENT_AFTER = 0.3;
const DOTS = 0.9; // "typing…" before the reply

const at = (s: number): CSSProperties => ({ animationDelay: `${s.toFixed(2)}s` });

function timeline(fields: string[]) {
  let t = 0.4;
  const starts = fields.map((f) => {
    const start = t;
    t += f.length * PER_CHAR + FIELD_GAP;
    return start;
  });
  const sent = t + SENT_AFTER;
  const reply = sent + 0.4;
  return { starts, sent, reply };
}

export function ContactDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useOnScreen(ref, 0.4);
  const userPaused = usePausedMotion();
  const reduced = useReducedMotion();
  // Held at the start until the card is seen, so the message types in front of the visitor.
  const paused = !visible || userPaused;

  const t = timeline(FIELDS);

  const animate = !reduced;

  return (
    <div ref={ref} aria-hidden="true" className="relative mx-auto flex w-full max-w-[340px] flex-col gap-2.5 lg:mx-0">
      <div className={`flex flex-col gap-2.5 ${paused ? "motion-paused" : ""}`}>
        <div className="rounded-2xl bg-card p-5 text-ink shadow-[0_20px_40px_-28px_rgba(20,20,20,0.6)]">
          <div className="flex items-center justify-between gap-2 border-b border-page pb-3">
            <p className="truncate text-xs font-semibold text-subtle">New message to Erle Daniel</p>
            <span
              className={`${animate ? "tag" : ""} rounded-full bg-ok-soft px-2 py-0.5 text-[11px] font-bold text-ok`}
              style={at(t.sent)}
            >
              Sent ✓
            </span>
          </div>
          <dl className="flex flex-col gap-3.5 pt-3.5 text-[15px]">
            {FIELDS.map((v, i) => (
              <div key={LABELS[i]} className="flex flex-col gap-0.5">
                <dt className="text-xs text-subtle">{LABELS[i]}</dt>
                <dd className="min-h-[22px] font-semibold">
                  <span
                    className={animate ? "typed inline" : ""}
                    style={
                      {
                        ...at(t.starts[i]),
                        animationDuration: `${(v.length * PER_CHAR).toFixed(2)}s`,
                        "--chars": v.length,
                      } as CSSProperties
                    }
                  >
                    {v}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          className={`${animate ? "tag" : ""} relative flex items-start gap-3 rounded-2xl bg-rock p-4 text-[15px] leading-snug text-rock-text`}
          style={at(t.reply)}
        >
          <Image
            src="/daniel.png"
            alt=""
            width={36}
            height={36}
            className="size-9 shrink-0 rounded-full object-cover ring-2 ring-white/25"
          />
          <div className="relative min-h-[60px] flex-1">
            {animate && (
              <span
                className="dots absolute left-0 top-2 flex gap-1"
                style={{ ...at(t.reply), animationDuration: `${DOTS}s` }}
              >
                {[0, 1, 2].map((d) => (
                  <span
                    key={d}
                    className="dot size-1.5 rounded-full bg-rock-muted"
                    style={{ ...at(t.reply + d * 0.12), animationDuration: `${DOTS / 2}s`, animationIterationCount: 2 }}
                  />
                ))}
              </span>
            )}
            <p className={animate ? "fade-in" : ""} style={at(t.reply + DOTS)}>
              Here’s a simple way to handle that: {REPLY}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
