"use client";

import { useEffect, useRef, useState } from "react";
import { BrandMark } from "./brand-mark";
import { MotionToggle } from "./motion-toggle";
import { useOnScreen, usePausedMotion, useReducedMotion } from "./use-motion";

// Hero visual: the visitor books a day on a customer's phone and it lands on the owner's phone.
// It plays by itself until someone touches it. Styles live in globals.css under .tryit.
// The salon, the guests and the dates are samples.

type Booking = { who: string; day: number; when: string; tint: string };

const MONTH = "February";
const MON = MONTH.slice(0, 3);
// Weekdays match February and March 2027.
const DAYS = [
  { name: "Friday", date: 12 },
  { name: "Saturday", date: 13 },
  { name: "Sunday", date: 14 },
  { name: "Friday", date: 19 },
  { name: "Saturday", date: 20 },
  { name: "Sunday", date: 21 },
];
const FULL = [1, 3]; // already full when the demo starts, as indexes into DAYS
const FIRST_CELL = 8; // the owner's two-week calendar runs from the 8th to the 21st

const START: Booking[] = [
  { who: "Ana", day: 13, when: `Sat, ${MON} 13`, tint: "#fbcfe8" },
  { who: "Tan family", day: 19, when: `Fri, ${MON} 19`, tint: "#ddd6fe" },
  { who: "Leo", day: 10, when: `Wed, ${MON} 10`, tint: "#fde68a" },
];
// Who books each open day, in turn.
const GUESTS = [
  { who: "Joy", tint: "#bfdbfe" },
  { who: "Rica", tint: "#fde68a" },
  { who: "Mia", tint: "#fbcfe8" },
  { who: "Ben", tint: "#bbf7d0" },
];

const short = (i: number) => `${DAYS[i].name.slice(0, 3)}, ${MON} ${DAYS[i].date}`;

// The self-playing demo: point at the button, point at a day, pick it, point at the button, book, start over.
const STEP_MS = [700, 1050, 550, 1050, 5200];
const DEMO_DAYS = [4, 2, 5];
const LAND_MS = 620; // the light reaches the owner's phone
const TOAST_MS = 2400;

function StatusBar() {
  return (
    <>
      <i className="isl" />
      <div className="st" aria-hidden="true">
        <span>9:41</span>
        <svg viewBox="0 0 24 12">
        <rect x=".7" y=".7" width="19.6" height="10.6" rx="3.2" fill="none" stroke="currentColor" strokeWidth="1.3"/>
        <rect x="2.7" y="2.7" width="12" height="6.6" rx="1.6" fill="currentColor"/>
        <path d="M22 4v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      </div>
    </>
  );
}

const SALON = (
  <svg viewBox="0 0 196 142" preserveAspectRatio="xMidYMax slice">
  <path fill="#1f5a5c" d="M0 0h196v142H0z"/>
  <path d="M0 118h196v24H0z" fill="#e9c9a4"/>
  <path d="M0 118h196v5H0z" fill="#c99f73"/>
  <rect x="54" y="34" width="88" height="68" rx="16" fill="#f0b88f"/>
  <rect x="69" y="40" width="58" height="56" rx="10" fill="#c5e6e4"/>
  <path d="m76 84 32-40h11L82 92z" fill="#fff" opacity=".55"/>
  <circle cx="62" cy="50" r="3.2" fill="#fff0b8"/>
  <circle cx="62" cy="68" r="3.2" fill="#fff0b8"/>
  <circle cx="62" cy="86" r="3.2" fill="#fff0b8"/>
  <circle cx="134" cy="50" r="3.2" fill="#fff0b8"/>
  <circle cx="134" cy="68" r="3.2" fill="#fff0b8"/>
  <circle cx="134" cy="86" r="3.2" fill="#fff0b8"/>
  <path d="M81 72q0-9 9-9h16q9 0 9 9v30H81z" fill="#b83a1c"/>
  <path d="M73 88h9v18h32V88h9v22q0 5-5 5H78q-5 0-5-5z" fill="#7d2410"/>
  <path d="M95 115h6v12h-6z" fill="#3a2a20"/>
  <path d="M80 130q18-9 36 0z" fill="#3a2a20"/>
  <path d="M10 84h32v4H10zM154 84h32v4h-32z" fill="#e9c9a4"/>
  <path d="M14 68h8v16h-8zM26 62h9v22h-9z" fill="#f0b88f"/>
  <path d="M28 57h5v5h-5zM16 64h4v4h-4z" fill="#fff"/>
  <path d="M161 74h18l-3 10h-12z" fill="#b83a1c"/>
  <path d="M170 74q-14-4-13-18 12 3 13 18 0-16 11-21 5 14-11 21z" fill="#7bbf86"/>
  </svg>
);

export function TryIt() {
  const root = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLButtonElement>(null);
  const againRef = useRef<HTMLButtonElement>(null);
  const daysRef = useRef<HTMLDivElement>(null);
  const finger = useRef<SVGSVGElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const [full, setFull] = useState(FULL);
  const [picked, setPicked] = useState<number | null>(null);
  const [booked, setBooked] = useState<number | null>(null); // the day on the ticket
  const [done, setDone] = useState(false);
  const [rows, setRows] = useState(START);
  const [toast, setToast] = useState(false);
  const [touched, setTouched] = useState(false);
  const [demo, setDemo] = useState({ step: 0, round: 0 });

  const visible = useOnScreen(root, 0.3);
  const reduced = useReducedMotion();
  const paused = usePausedMotion();
  const still = reduced || paused || !visible;
  const allFull = full.length === DAYS.length;
  const latest = rows.length > START.length ? rows[0] : null;

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  function reset() {
    clearTimers();
    setFull(FULL);
    setPicked(null);
    setDone(false);
    setRows(START);
    setToast(false);
  }

  function book(i: number) {
    const guest = GUESTS[(full.length - FULL.length) % GUESTS.length];
    setBooked(i);
    setDone(true);
    setFull((f) => [...f, i]);
    setPicked(null);
    timers.current.push(
      setTimeout(
        () => {
          setRows((r) => [{ ...guest, day: DAYS[i].date, when: short(i) }, ...r]);
          setToast(true);
          timers.current.push(setTimeout(() => setToast(false), TOAST_MS));
        },
        reduced ? 0 : LAND_MS,
      ),
    );
  }

  const demoDay = DEMO_DAYS[demo.round % DEMO_DAYS.length];
  const playing = !still && !touched;

  // Runs one step, then moves on. Pausing or scrolling away stops it; coming back repeats the current step.
  useEffect(() => {
    if (!playing) return;
    const { step, round } = demo;
    const target = step === 1 || step === 2 ? daysRef.current?.children[demoDay] : bookRef.current;
    if (finger.current && root.current && target) {
      const a = root.current.getBoundingClientRect();
      const b = target.getBoundingClientRect();
      finger.current.style.transform = `translate(${b.left - a.left + b.width * 0.5}px, ${b.top - a.top + b.height * 0.66}px)`;
    }
    const id = setTimeout(() => {
      if (step === 1) setPicked(demoDay);
      if (step === 3) book(demoDay);
      if (step === 4) reset();
      setDemo(step === 4 ? { step: 0, round: round + 1 } : { step: step + 1, round });
    }, STEP_MS[step]);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- book and reset only set state; `demo` decides when to run
  }, [playing, demo]);

  // The phones lean toward the mouse, but hold still while it is over the one people tap.
  useEffect(() => {
    if (still || !window.matchMedia("(hover: hover)").matches) return;
    const clamp = (n: number) => Math.max(-1, Math.min(1, n));
    const lean = (e: globalThis.PointerEvent) => {
      const el = root.current;
      if (!el || (e.target instanceof Element && e.target.closest(".cus"))) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--ry", String(clamp((e.clientX - r.left - r.width / 2) / 500) * 5));
      el.style.setProperty("--rx", String(clamp((e.clientY - r.top - r.height / 2) / 400) * -4));
    };
    window.addEventListener("pointermove", lean);
    return () => window.removeEventListener("pointermove", lean);
  }, [still]);

  const takeOver = () => setTouched(true);

  return (
    <div className="flex flex-col">
      <div className="tryit">
        <div
          ref={root}
          role="group"
          aria-label="Try it: book a day at a sample salon and see it arrive on the owner’s phone"
          className="stage"
          onPointerDown={takeOver}
          onFocus={takeOver}
        >
          <div className="back" aria-hidden="true">
            <svg viewBox="0 0 400 500" preserveAspectRatio="none">
            <circle cx="318" cy="70" r="40" fill="#fff6e4"/>
            <path d="M0 330q110-54 210-12t190-30v212H0z" fill="#cf5a24"/>
            <path d="M0 384q120-40 220-4t180-22v142H0z" fill="#a8400f"/>
            <path d="M0 436q130-30 230 0t170-14v78H0z" fill="#6e2a0a"/>
            <path d="M0 352q110-54 210-12t190-30M0 406q120-40 220-4t180-22" fill="none" stroke="#ffd2a8" strokeOpacity=".5" strokeWidth="1.5"/>
            </svg>
          </div>
          <span className="lab right-[22px] top-[88px]">Your phone</span>
          <span className="lab left-[10px] -top-[34px]">Your customer’s phone</span>

          <div className="ph own">
            <div className="scr">
              <StatusBar />
              <div className="num">
                <b key={rows.length} className={latest ? "up" : ""}>
                  {rows.length}
                </b>
                <span>
                  appointments
                  <br />
                  coming up
                </span>
              </div>
              <div className="cal" aria-hidden="true">
                {Array.from({ length: 14 }, (_, i) => {
                  const day = FIRST_CELL + i;
                  return (
                    <i key={day} className={`${rows.some((r) => r.day === day) ? "f" : ""} ${latest?.day === day ? "nw" : ""}`}>
                      {day}
                    </i>
                  );
                })}
              </div>
              {/* Announced only once the visitor is the one booking, not while the demo plays. */}
              <ul className="list" aria-live={touched ? "polite" : "off"}>
                {rows.slice(0, 4).map((r) => (
                  <li key={r.day} className={`bk ${r === latest ? "new" : ""}`}>
                    <span aria-hidden="true" style={{ background: r.tint }}>
                      {r.who[0]}
                    </span>
                    <div>
                      {r.who}
                      <small>{r.when}</small>
                    </div>
                  </li>
                ))}
              </ul>
              <span className="zero">No messages to answer</span>
            </div>
            <i className="glare" />
          </div>

          <div className="ph cus">
            <div className="scr">
              <StatusBar />
              <div className="pic" aria-hidden="true">
                {SALON}
              </div>
              <div className="form" inert={done}>
                <span className="t">Daniel Salon</span>
                <span className="sm">Pick a day for your visit</span>
                <div ref={daysRef} className="days">
                  {DAYS.map((d, i) => {
                    const isFull = full.includes(i);
                    return (
                      <button
                        key={d.date}
                        type="button"
                        disabled={isFull}
                        aria-pressed={picked === i}
                        // Starts with the visible text, so voice control finds it.
                        aria-label={`${isFull ? "Full" : d.name.slice(0, 3)} ${d.date} ${MONTH}`}
                        onClick={() => setPicked(i)}
                      >
                        {isFull ? "Full" : d.name.slice(0, 3)}{" "}
                        <span>{d.date}</span>
                      </button>
                    );
                  })}
                </div>
                <button
                  ref={bookRef}
                  type="button"
                  className="book"
                  disabled={picked === null}
                  onClick={() => {
                    if (picked === null) return;
                    book(picked);
                    setTimeout(() => againRef.current?.focus({ preventScroll: true }), 50);
                  }}
                >
                  {picked === null ? "Pick a day" : `Book ${short(picked)}`}
                </button>
              </div>
              <div className={`done ${done ? "on" : ""}`}>
                <svg viewBox="0 0 60 60">
                <circle cx="30" cy="30" r="30" fill="#86efac"/>
                <path d="m18 31 8 8 17-18" fill="none" stroke="#14532d" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="t mt-3">You’re booked!</span>
                <div className="ticket">
                  <strong>{booked !== null && DAYS[booked].name}</strong>
                  <b>{booked !== null && `${MON} ${DAYS[booked].date}`}</b>
                  <em>Daniel Salon</em>
                </div>
                <button
                  ref={againRef}
                  type="button"
                  className="again"
                  onClick={() => {
                    if (allFull) reset();
                    else setDone(false);
                    setTimeout(() => daysRef.current?.querySelector<HTMLElement>("button:enabled")?.focus({ preventScroll: true }), 50);
                  }}
                >
                  {allFull ? "Start over" : "Book another day"}
                </button>
              </div>
            </div>
            <i className="glare" />
          </div>

          <div className={`arrival ${toast ? "on" : ""}`} aria-hidden="true">
            <BrandMark className="size-8 shrink-0" />
            <span>
              New appointment
              <small>{latest && `${latest.who}, ${latest.when}`}</small>
            </span>
          </div>
          {/* The booking travelling from one phone to the other. */}
          {done && (
            <>
              <i className="orb" />
              <i className="orb" style={{ width: 11, height: 11, animationDelay: "0.05s" }} />
            </>
          )}
          <svg ref={finger} aria-hidden="true" viewBox="0 0 24 24" className="finger" style={{ opacity: playing && demo.step < 4 ? 1 : 0 }}>
            <path d="M8.5 12V4.7a1.7 1.7 0 0 1 3.4 0V10l5.6 1.2a2.4 2.4 0 0 1 1.9 2.7l-.8 5a3 3 0 0 1-3 2.6h-3.5a3.5 3.5 0 0 1-2.8-1.4L5 14.9a1.6 1.6 0 0 1 2.5-2z" fill="#fff" stroke="var(--color-rock)" strokeWidth="1.4" strokeLinejoin="round"/>
          </svg>
          <p className="tip" aria-hidden="true">
            <svg viewBox="0 0 34 40" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M30 34C14 34 8 22 10 5M4 12l6-8 7 7"/>
            </svg>
            Try it, pick a day
          </p>
        </div>
      </div>
      <MotionToggle className="self-end" />
    </div>
  );
}
