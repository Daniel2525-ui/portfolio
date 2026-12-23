"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useOnScreen, usePausedMotion, useReducedMotion } from "./use-motion";

// Small moving pictures of each problem, behind the quote in the Solutions card. Decorative.
// Motion lives in globals.css (the sc-* classes); counters and typing tick here.

const A = "var(--color-accent)";
const AS = "var(--color-accent-soft)";
const ROCK = "var(--color-rock)";
const INK = "var(--color-ink)";
const MUTED = "#6a6d74";
const LINE = "var(--color-edge)";
const HAND: CSSProperties = { fontFamily: "var(--font-caveat), cursive" };
const SHADOW = "url(#scene-shadow)";

function T({
  x,
  y,
  children,
  size = 13,
  w = 600,
  fill = INK,
  anchor,
  hand,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  w?: number;
  fill?: string;
  anchor?: "middle" | "end";
  hand?: boolean;
}) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={w} fill={fill} textAnchor={anchor} style={hand ? HAND : undefined}>
      {children}
    </text>
  );
}

const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

// A counter that steps once per tick and wraps back to where it started.
function cycle(from: number, to: number, tick: number) {
  const span = Math.abs(to - from) + 1;
  return from + Math.sign(to - from) * (tick % span);
}

function Bookings({ tick }: { tick: number }) {
  const asks = ["still available?", "open on Sat?", "any slots on the 14th?", "how much?"];
  return (
    <>
      <g filter={SHADOW} className="sc-bob">
        <rect x="28" y="70" width="236" height="200" rx="16" fill="#fff" />
        <rect x="28" y="70" width="236" height="38" rx="16" fill={A} />
        <rect x="28" y="92" width="236" height="16" fill={A} />
        <text x="46" y="95" fontSize="12" fontWeight="800" fill="#fff" letterSpacing="1.5">
          DECEMBER
        </text>
        {Array.from({ length: 21 }, (_, i) => {
          const x = 40 + (i % 7) * 31;
          const y = 118 + Math.floor(i / 7) * 42;
          return [3, 9, 15].includes(i) ? (
            <g key={i} className="sc-pulse" style={delay(i * 0.15)}>
              <rect x={x} y={y} width="27" height="34" rx="7" fill={AS} />
              <T x={x + 13.5} y={y + 23} anchor="middle" fill={A} w={800} size={16}>
                ?
              </T>
            </g>
          ) : (
            <g key={i}>
              <rect x={x} y={y} width="27" height="34" rx="7" fill="#f4f1ec" />
              <T x={x + 13.5} y={y + 22} anchor="middle" fill={MUTED} size={12}>
                {i + 8}
              </T>
            </g>
          );
        })}
      </g>
      <g filter={SHADOW}>
        <rect x="292" y="18" width="216" height="290" rx="30" fill={ROCK} />
        <rect x="302" y="28" width="196" height="280" rx="22" fill="#f7f3ee" />
        <T x={318} y={56} w={800} size={14}>
          Messages
        </T>
        {asks.map((s, i) => (
          <g key={s} className="sc-pop" style={delay(i * 0.9)}>
            <rect x="314" y={72 + i * 42} width={s.length * 7.2 + 26} height="32" rx="14" fill="#fff" filter={SHADOW} />
            <T x={327} y={93 + i * 42}>
              {s}
            </T>
          </g>
        ))}
        <g transform="translate(314 244)">
          <rect width="56" height="28" rx="14" fill="#fff" />
          {[0, 1, 2].map((i) => (
            <circle key={i} className="sc-dot" style={delay(i * 0.15)} cx={16 + i * 12} cy="14" r="4" fill={MUTED} />
          ))}
        </g>
      </g>
      <circle className="sc-ring" cx="502" cy="26" r="20" fill={A} />
      <g className="sc-pulse">
        <circle cx="502" cy="26" r="20" fill={A} />
        <T x={502} y={32} anchor="middle" fill="#fff" w={800} size={15}>
          {cycle(23, 99, tick)}
        </T>
      </g>
    </>
  );
}

function Payments() {
  const ink = "#2b3a67";
  const rows = ["Santos — 4,500 ✓", "Cruz — 2,000 (gcash?)", "deposit 10k", "Reyes — says paid?", "Lim — ???"];
  return (
    <>
      <g transform="rotate(-5 190 170)" filter={SHADOW}>
        <rect x="30" y="50" width="310" height="240" rx="10" fill="#fffdf7" />
        <line x1="70" y1="50" x2="70" y2="290" stroke="#f3a5a5" strokeWidth="2" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1="30" y1={88 + i * 32} x2="340" y2={88 + i * 32} stroke="#d6e4f0" strokeWidth="1.4" />
        ))}
        {rows.map((r, i) => (
          <T key={r} x={82} y={82 + i * 32} hand size={22} fill={ink}>
            {r}
          </T>
        ))}
        <path className="sc-write" d="M80 140 L172 136" stroke={A} strokeWidth="3" strokeLinecap="round" fill="none" />
        <T x={182} y={148} hand size={24} fill={A} w={700}>
          5k??
        </T>
      </g>
      <g className="sc-bob" style={delay(-1)}>
        <g transform="rotate(9 450 200)" filter={SHADOW}>
          <path d="M400 150h96v120l-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7-8-7z" fill="#fff" />
          <T x={412} y={174} size={10} w={800} fill={MUTED}>
            RECEIPT
          </T>
          {[0, 1, 2].map((i) => (
            <line key={i} x1="412" y1={190 + i * 16} x2={480 - i * 12} y2={190 + i * 16} stroke={LINE} strokeWidth="4" strokeLinecap="round" />
          ))}
        </g>
      </g>
      <g className="sc-slidein" filter={SHADOW}>
        <rect x="300" y="36" width="236" height="64" rx="18" fill="#fff" />
        <circle cx="330" cy="68" r="17" fill="#16a34a" />
        <T x={330} y={74} anchor="middle" fill="#fff" w={800} size={16}>
          ₱
        </T>
        <T x={356} y={62} w={800}>
          You received ₱2,000
        </T>
        <T x={356} y={82} size={12} fill={MUTED}>
          from: unknown number
        </T>
      </g>
    </>
  );
}

function Dashboard() {
  return (
    <>
      <g filter={SHADOW}>
        <rect x="30" y="60" width="300" height="230" rx="16" fill="#fff" />
        <T x={50} y={92} w={800} size={14}>
          Sales
        </T>
        <T x={310} y={92} anchor="end" fill={MUTED} size={12}>
          this week
        </T>
        <line x1="50" y1="250" x2="310" y2="250" stroke={LINE} strokeWidth="2" />
        {[
          [62, 120, 0],
          [112, 80, 0.4],
          [212, 140, 0.8],
        ].map(([x, h, d]) => (
          <rect key={x} className="sc-bar" style={delay(d)} x={x} y={250 - h} width="36" height={h} rx="6" fill={A} opacity=".85" />
        ))}
        {[162, 262].map((x, i) => (
          <g key={x} className="sc-blink" style={delay(i * 0.5)}>
            <rect x={x} y="170" width="36" height="80" rx="6" fill="none" stroke="var(--color-strata)" strokeWidth="2" strokeDasharray="5 5" />
            <T x={x + 18} y={216} anchor="middle" fill="#9ca0a6" w={800} size={20}>
              ?
            </T>
          </g>
        ))}
      </g>
      {/* view-box: tilt around the given point. The scene-wide fill-box would shift the notes onto each other. */}
      <g className="sc-sway">
        <g transform="rotate(-6 420 78)" style={{ transformBox: "view-box" }} filter={SHADOW}>
          <rect x="360" y="22" width="130" height="110" fill="#ffe873" />
          <T x={374} y={62} hand size={24} fill="#5c4a0a">
            sales this
          </T>
          <T x={374} y={88} hand size={24} fill="#5c4a0a">
            week??
          </T>
        </g>
      </g>
      <g className="sc-sway" style={delay(-2)}>
        <g transform="rotate(5 454 222)" style={{ transformBox: "view-box" }} filter={SHADOW}>
          <rect x="384" y="168" width="130" height="110" fill="#ffd2a8" />
          <T x={398} y={208} hand size={24} fill="#6b3410">
            ask Mia
          </T>
          <T x={398} y={234} hand size={24} fill="#6b3410">
            for the list
          </T>
        </g>
      </g>
      <g className="sc-bob">
        <circle cx="350" cy="166" r="22" fill="#fff" filter={SHADOW} />
        <T x={350} y={174} anchor="middle" fill={A} w={800} size={22}>
          ?
        </T>
      </g>
    </>
  );
}

function Box({ x, y, h = 54, className }: { x: number; y: number; h?: number; className?: string }) {
  return (
    <g className={className}>
      <rect x={x} y={y} width="58" height={h} rx="5" fill="#e3bf8e" filter={SHADOW} />
      <rect x={x + 22} y={y} width="14" height={h} fill="#cfa46d" />
    </g>
  );
}

function Inventory({ tick }: { tick: number }) {
  return (
    <>
      {[0, 1].map((r) => (
        <g key={r}>
          <rect x="20" y={150 + r * 112} width="520" height="12" rx="4" fill="#b98a57" />
          <rect x="20" y={162 + r * 112} width="520" height="6" fill="#9c7243" />
        </g>
      ))}
      {[40, 108, 176, 244, 312, 380].map((x, i) => (
        <Box key={x} x={x} y={96} className={`sc-gone${i}`} />
      ))}
      <g className="sc-pulse" style={delay(0.3)}>
        <rect x="456" y="96" width="58" height="54" rx="5" fill="none" stroke={A} strokeWidth="2" strokeDasharray="6 5" />
      </g>
      {[52, 124, 300, 372, 444].map((x) => (
        <Box key={x} x={x} y={208} />
      ))}
      <rect x="200" y="226" width="58" height="36" rx="5" fill="none" stroke="#b98a57" strokeWidth="2" strokeDasharray="6 5" />
      <g filter={SHADOW}>
        <rect x="40" y="24" width="210" height="48" rx="14" fill="#fff" />
        <T x={58} y={54} w={700} size={14}>
          Egg tarts
        </T>
        <T x={232} y={54} anchor="end" w={800} size={16} fill={A}>
          {cycle(8, 0, tick)}
        </T>
      </g>
      <circle className="sc-ring" cx="465" cy="60" r="30" fill={A} />
      <g className="sc-pulse">
        <rect x="420" y="44" width="90" height="34" rx="17" fill={A} />
        <T x={465} y={66} anchor="middle" fill="#fff" w={800} size={14}>
          0 left
        </T>
      </g>
    </>
  );
}

function Report({ children }: { children?: ReactNode }) {
  return (
    <>
      <rect width="210" height="160" rx="12" fill="#fff" />
      <T x={18} y={30} w={800}>
        Daily report
      </T>
      {children}
    </>
  );
}

function Automations({ tick }: { tick: number }) {
  const violet = "#5b3fb0";
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${50 + i * 20} ${70 + i * 16})`} filter={SHADOW}>
          <Report />
        </g>
      ))}
      <g className="sc-stack">
        <g transform="translate(130 134)" filter={SHADOW}>
          <Report>
            {[0, 1, 2].map((j) => (
              <g key={j}>
                <rect x="18" y={48 + j * 30} width="16" height="16" rx="4" fill={AS} stroke={A} strokeWidth="1.5" />
                <path d={`M22 ${56 + j * 30}l3 3 6-7`} stroke={A} strokeWidth="2" fill="none" strokeLinecap="round" />
                <line x1="44" y1={56 + j * 30} x2={170 - j * 24} y2={56 + j * 30} stroke={LINE} strokeWidth="5" strokeLinecap="round" />
              </g>
            ))}
          </Report>
        </g>
      </g>
      <circle cx="448" cy="110" r="58" fill="#fff" filter={SHADOW} />
      <g className="sc-spin-slow">
        <path d="M448 64a46 46 0 1 1-40 23" stroke={violet} strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M402 76l6 14 14-5" stroke={violet} strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
      <T x={448} y={106} anchor="middle" w={800} size={16} fill={violet}>
        again
      </T>
      <T x={448} y={126} anchor="middle" size={12} fill={MUTED}>
        and again
      </T>
      <g filter={SHADOW}>
        <rect x="390" y="200" width="130" height="44" rx="14" fill="#fff" />
        <T x={408} y={228} w={700} size={14} fill={MUTED}>
          Day
        </T>
        <T x={500} y={228} anchor="end" w={800} size={16}>
          {cycle(214, 999, tick)}
        </T>
      </g>
    </>
  );
}

const QUERY = "egg tarts near me";

/** Types `text` at a person's pace: 60–160 ms a key, a beat longer at spaces, then holds and starts over. */
function useTyped(text: string, moving: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!moving) return;
    let i = 0;
    let id: ReturnType<typeof setTimeout>;
    const next = () => {
      i = i >= text.length ? 0 : i + 1;
      setN(i);
      const wait =
        i === text.length ? 2200 : i === 0 ? 500 : 60 + Math.random() * 100 + (text[i] === " " ? 80 : 0);
      id = setTimeout(next, wait);
    };
    id = setTimeout(next, 500);
    return () => clearTimeout(id);
  }, [text, moving]);
  return n;
}

function Website({ still, moving }: { still: boolean; moving: boolean }) {
  const n = useTyped(QUERY, moving);
  const typed = still ? QUERY : QUERY.slice(0, n) + (n < QUERY.length ? "|" : "");
  return (
    <>
      <defs>
        <pattern id="scene-stripe" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="16" fill="#facc15" />
          <rect x="8" width="8" height="16" fill={ROCK} />
        </pattern>
      </defs>
      <g filter={SHADOW}>
        <rect x="26" y="40" width="330" height="250" rx="12" fill="#fff" />
        <rect x="26" y="40" width="330" height="30" rx="12" fill="#e8ebee" />
        <rect x="26" y="58" width="330" height="12" fill="#e8ebee" />
        {["#f87171", "#fbbf24", "#4ade80"].map((c, i) => (
          <circle key={c} cx={44 + i * 14} cy="55" r="5" fill={c} />
        ))}
        <rect x="26" y="70" width="330" height="22" fill="url(#scene-stripe)" />
        <rect x="110" y="74" width="162" height="14" fill={ROCK} />
        <T x={191} y={85} anchor="middle" fill="#facc15" w={800} size={10}>
          UNDER CONSTRUCTION
        </T>
        <rect x="46" y="108" width="110" height="84" rx="4" fill="var(--color-page)" />
        <path d="M60 178l26-30 18 20 14-12 24 22z" fill="var(--color-strata)" />
        <circle cx="130" cy="128" r="8" fill="var(--color-strata)" />
        {[0, 1, 2].map((i) => (
          <line key={i} x1="174" y1={118 + i * 20} x2={330 - i * 36} y2={118 + i * 20} stroke={LINE} strokeWidth="6" strokeLinecap="round" />
        ))}
        <T x={46} y={216} size={11} fill={MUTED}>
          © 2014
        </T>
        <circle className="sc-spin" cx="200" cy="232" r="14" fill="none" stroke={A} strokeWidth="4" strokeDasharray="60 30" strokeLinecap="round" />
        <rect x="46" y="262" width="290" height="8" rx="4" fill="var(--color-page)" />
        <rect className="sc-stutter" x="46" y="262" width="290" height="8" rx="4" fill={A} />
      </g>
      <g className="sc-bob">
        <g filter={SHADOW}>
          <rect x="320" y="120" width="216" height="46" rx="23" fill="#fff" />
          <circle cx="344" cy="143" r="7" fill="none" stroke={MUTED} strokeWidth="2.2" />
          <line x1="349" y1="148" x2="355" y2="154" stroke={MUTED} strokeWidth="2.2" />
          <T x={364} y={148}>
            {typed}
          </T>
        </g>
      </g>
      <g className="sc-shake">
        <g filter={SHADOW}>
          <rect x="350" y="182" width="170" height="44" rx="14" fill="#fff" />
          <circle cx="372" cy="204" r="10" fill={AS} />
          <T x={372} y={209} anchor="middle" fill={A} w={800} size={14}>
            !
          </T>
          <T x={390} y={209} w={700}>
            No results found
          </T>
        </g>
      </g>
    </>
  );
}

type Art = (p: { tick: number; still: boolean; moving: boolean }) => ReactNode;

/** Per problem: the card's colour wash, its corner glow, the label colour and the drawing. Keyed by Problem.screen. */
export const SCENES: Record<string, { tint: string; glow: string; tag: string; Art: Art }> = {
  Bookings: { tint: "#fde3d3", glow: "#f9b98f", tag: A, Art: Bookings },
  Payments: { tint: "#dff3e4", glow: "#9fdcb0", tag: "var(--color-ok)", Art: Payments },
  Dashboard: { tint: "#fdf0c4", glow: "#f6d36b", tag: "#7a5c0c", Art: Dashboard },
  Inventory: { tint: "#f6e4cc", glow: "#e8b87a", tag: "#8a5a1c", Art: Inventory },
  Automations: { tint: "#ece6fb", glow: "#c3b2f2", tag: "#5b3fb0", Art: Automations },
  "Your website": { tint: "#dde9f7", glow: "#9cc0ec", tag: "#1e4f8a", Art: Website },
};

export function ProblemScene({ screen }: { screen: string }) {
  const scene = SCENES[screen];
  const ref = useRef<HTMLDivElement>(null);
  const visible = useOnScreen(ref, 0.3);
  const userPaused = usePausedMotion();
  const reduced = useReducedMotion();
  const still = reduced || userPaused || !visible;
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (still) return;
    const id = setInterval(() => setTick((t) => t + 1), 700);
    return () => clearInterval(id);
  }, [still]);

  if (!scene) return null;
  const { Art, glow } = scene;
  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 ${still ? "motion-paused" : ""}`}>
      <div
        className="absolute -right-[15%] -bottom-[30%] aspect-square w-[70%] rounded-full opacity-80"
        style={{ background: `radial-gradient(${glow}, transparent 65%)` }}
      />
      {/* Wider than the card, so the scene reads bigger and bleeds off both edges. */}
      <svg viewBox="0 0 560 300" className="sc-scene sc-in absolute bottom-0 left-1/2 w-[112%] max-w-none -translate-x-1/2">
        <defs>
          <filter id="scene-shadow" x="-20%" y="-20%" width="140%" height="160%">
            <feDropShadow dx="0" dy="8" stdDeviation="9" floodColor={ROCK} floodOpacity=".16" />
          </filter>
        </defs>
        <Art tick={tick} still={reduced} moving={!still} />
      </svg>
    </div>
  );
}
