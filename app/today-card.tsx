"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

// The organized side of the hero: a week that the card steps through, one day at a time, forever.
// Each day shows its own bookings and takings. On Saturday, Joy's payment (from the chat) lands:
// her "Checking" flips to "Paid" and the total counts up. All figures are sample data.

type Status = "Paid" | "Held" | "Checking";
type Row = { who: string; what: string; status: Status };
type Day = { letter: string; date: number; label: string; full: boolean; collected: number; rows: [Row, Row, Row] };

// Same customers, and avatar colours, as the chat on the left.
const TINTS: Record<string, string> = { Maria: "#fde68a", Joy: "#bfdbfe", Ana: "#fbcfe8", Ben: "#bbf7d0" };

const WEEK: Day[] = [
  {
    letter: "M",
    date: 8,
    label: "Mon, Dec 8",
    full: false,
    collected: 7400,
    rows: [
      { who: "Ben", what: "Room 1", status: "Paid" },
      { who: "Walk-in", what: "Lunch, 6", status: "Paid" },
      { who: "Cruz", what: "Room 3", status: "Held" },
    ],
  },
  {
    letter: "T",
    date: 9,
    label: "Tue, Dec 9",
    full: false,
    collected: 9800,
    rows: [
      { who: "Ben", what: "Room 1", status: "Paid" },
      { who: "Lim", what: "Room 2", status: "Paid" },
      { who: "Office", what: "Lunch, 12", status: "Paid" },
    ],
  },
  {
    letter: "W",
    date: 10,
    label: "Wed, Dec 10",
    full: false,
    collected: 4600,
    rows: [
      { who: "Reyes", what: "Room 2", status: "Paid" },
      { who: "Walk-in", what: "Merienda, 4", status: "Paid" },
      { who: "Tan", what: "Room 3", status: "Held" },
    ],
  },
  {
    letter: "T",
    date: 11,
    label: "Thu, Dec 11",
    full: false,
    collected: 6900,
    rows: [
      { who: "Garcia", what: "Room 1", status: "Paid" },
      { who: "Club", what: "Dinner, 10", status: "Paid" },
      { who: "Uy", what: "Room 2", status: "Held" },
    ],
  },
  {
    letter: "F",
    date: 12,
    label: "Fri, Dec 12",
    full: true,
    collected: 12000,
    rows: [
      { who: "Maria", what: "Room 1", status: "Paid" },
      { who: "Uy", what: "Room 2", status: "Paid" },
      { who: "Ocampo", what: "Room 3", status: "Paid" },
    ],
  },
  {
    letter: "S",
    date: 13,
    label: "Sat, Dec 13",
    full: true,
    collected: 14000,
    rows: [
      { who: "Joy", what: "Room 2", status: "Checking" },
      { who: "Maria", what: "Room 1", status: "Paid" },
      { who: "Lopez", what: "Room 3", status: "Paid" },
    ],
  },
  {
    letter: "S",
    date: 14,
    label: "Sun, Dec 14",
    full: true,
    collected: 21000,
    rows: [
      { who: "Ana", what: "Event, 30 pax", status: "Paid" },
      { who: "Maria", what: "Check-out", status: "Paid" },
      { who: "Lopez", what: "Room 3", status: "Paid" },
    ],
  },
];

const JOY_DAY = 5; // Saturday
const JOY_PAYMENT = 4500;
const DAY_MS = 2600; // time on each day
const FLIP_MS = 1100; // into Saturday, when Joy's payment lands

const STATUS_STYLE: Record<Status, string> = {
  Paid: "bg-ok-soft text-ok",
  Held: "bg-page text-muted",
  Checking: "bg-accent-soft text-accent-deep",
};

const peso = (n: number) => `₱${n.toLocaleString("en-PH")}`;
const at = (s: number): CSSProperties => ({ animationDelay: `${s.toFixed(2)}s` });

function Avatar({ name }: { name: string }) {
  return (
    <span
      aria-hidden="true"
      className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-strata text-[11px] font-extrabold text-ink"
      style={TINTS[name] ? { background: TINTS[name] } : undefined}
    >
      {name[0]}
    </span>
  );
}

export function TodayCard({
  enterAt,
  paused,
  reduced,
  className,
  children,
}: {
  enterAt: number; // seconds until the card has slid in; the week starts moving after that
  paused: boolean;
  reduced: boolean;
  className: string;
  children: ReactNode; // the "handled automatically" ticker
}) {
  const [started, setStarted] = useState(false);
  const [day, setDay] = useState(0);
  const [paid, setPaid] = useState(false); // Joy's payment has landed this Saturday

  useEffect(() => {
    if (started || paused || reduced) return;
    const t = setTimeout(() => setStarted(true), (enterAt + 1.8) * 1000);
    return () => clearTimeout(t);
  }, [started, paused, reduced, enterAt]);

  useEffect(() => {
    if (!started || paused || reduced) return;
    const flip = day === JOY_DAY && !paid ? setTimeout(() => setPaid(true), FLIP_MS) : undefined;
    const next = setTimeout(() => {
      setPaid(false);
      setDay((d) => (d + 1) % WEEK.length);
    }, DAY_MS);
    return () => {
      clearTimeout(flip);
      clearTimeout(next);
    };
  }, [started, paused, reduced, day, paid]);

  // With motion reduced, hold on Saturday after the payment: the most telling moment.
  const shown = reduced ? JOY_DAY : day;
  const landed = reduced || paid;
  const today = WEEK[shown];
  const joyLanded = shown === JOY_DAY && landed;
  const collected = today.collected + (joyLanded ? JOY_PAYMENT : 0);
  // First day rises in with the card; later days change quickly.
  const rowDelay = (i: number) => (started ? i * 0.07 : enterAt + 0.65 + i * 0.2);

  return (
    <div className={className} style={at(enterAt)}>
      <div className="flex items-center justify-between gap-2">
        <span key={shown} className="fade-in text-[13px] font-bold text-white">
          {today.label}
        </span>
        <span
          className="tag rounded-full bg-ok-deep px-2 py-0.5 text-[11px] font-extrabold text-ok-bright"
          style={at(enterAt + 1.4)}
        >
          Inbox clear ✓
        </span>
      </div>

      <div className="settle relative flex items-baseline gap-2" style={at(enterAt + 0.3)}>
        <span
          key={`${shown}-${collected}`}
          className="fade-in font-display text-2xl font-extrabold tracking-[-0.02em] text-white"
        >
          {peso(collected)}
        </span>
        <span className="text-xs text-rock-muted">collected</span>
        {joyLanded && !reduced && (
          <span className="note absolute right-0 top-1 text-xs font-extrabold text-ok-bright">
            +{peso(JOY_PAYMENT)}
          </span>
        )}
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEK.map((d, i) => (
          <span key={i} className="settle flex flex-col gap-1" style={at(enterAt + 0.4 + i * 0.05)}>
            <span className="text-[11px] font-bold text-rock-muted">{d.letter}</span>
            <span
              className={`flex h-7 items-center justify-center rounded-md text-xs font-bold transition-shadow duration-300 ${
                d.full ? "bg-accent text-white" : "bg-rock-raised text-rock-muted"
              } ${i === shown ? "shadow-[0_0_0_2px_var(--color-rock-accent)]" : ""}`}
            >
              {d.date}
            </span>
          </span>
        ))}
      </div>

      <ul key={shown} className="rounded-[14px] bg-card px-3 py-0.5 text-ink">
        {today.rows.map((r, i) => {
          const isJoy = shown === JOY_DAY && r.who === "Joy";
          const status: Status = isJoy && landed ? "Paid" : r.status;
          return (
            <li
              key={`${r.who}-${r.what}`}
              className={`settle -mx-1.5 flex items-center justify-between gap-2 rounded-lg border-b border-page px-1.5 py-2 text-[13px] last:border-0 ${
                isJoy && landed && !reduced ? "row-flash" : ""
              }`}
              style={at(rowDelay(i))}
            >
              <span className="flex min-w-0 items-center gap-2">
                <Avatar name={r.who} />
                <span className="truncate">
                  <span className="font-semibold">{r.who}</span>
                  <span className="text-subtle"> · {r.what}</span>
                </span>
              </span>
              <span
                key={status}
                className={`${isJoy && landed && !reduced ? "tag" : ""} shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${STATUS_STYLE[status]}`}
              >
                {isJoy && landed ? "Paid ✓" : status}
              </span>
            </li>
          );
        })}
      </ul>

      {children}
    </div>
  );
}
