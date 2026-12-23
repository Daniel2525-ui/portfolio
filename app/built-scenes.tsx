"use client";

import { useEffect, useState } from "react";
import { ACCENT, at, Box, MUTED, ROCK, Scene, T, useStill } from "./scene-kit";

// Sample screens of the "Also built" projects, and the guesthouse beside the client quote. Decorative, sample data.

const TEAL = "#0e7c86";
const VIOLET = "#6d28d9";

/** Counts up once every 1.5 s while on screen. */
function useTick() {
  const { ref, still } = useStill();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (still) return;
    const id = setInterval(() => setTick((t) => t + 1), 1500);
    return () => clearInterval(id);
  }, [still]);
  return { ref, tick };
}

const SALE = [
  ["Egg tart", "×2"],
  ["Matcha cookie", "×3"],
  ["Donut", "×1"],
];

export function PosScene() {
  const { ref, tick } = useTick();
  const stock = 12 - (tick % 9); // sells down to 4, then restocked
  return (
    <div ref={ref}>
      <Scene w={430} h={250}>
        <Box x={26} y={24} w={214} h={240} r={16} lift />
        <T x={44} y={52} size={14} w={800}>
          New sale
        </T>
        <T x={222} y={52} size={11} fill={MUTED} anchor="end">
          Example
        </T>
        {SALE.map(([name, qty], i) => (
          <g key={name} className="fx-slide" style={at(i * 0.5)}>
            <Box x={40} y={66 + i * 42} w={186} h={34} r={10} fill="#eef9f9" />
            <T x={52} y={88 + i * 42}>{name}</T>
            <T x={214} y={88 + i * 42} w={800} fill={TEAL} anchor="end">
              {qty}
            </T>
          </g>
        ))}
        <Box x={40} y={200} w={186} h={38} r={12} fill={TEAL} lift />
        <T x={133} y={224} size={14} w={800} fill="#fff" anchor="middle">
          Sale saved ✓
        </T>
        <g className="sc-bob">
          <Box x={262} y={44} w={148} h={84} r={14} lift />
          <T x={278} y={70} size={12} w={700} fill={MUTED}>
            Egg tarts
          </T>
          <T x={278} y={94} size={18} w={800}>{`${stock} left`}</T>
          <Box x={278} y={106} w={116} h={8} r={4} fill="#e2eeef" />
          <rect x="278" y="106" width={(stock / 12) * 116} height="8" rx="4" fill={stock < 6 ? ACCENT : TEAL} className="transition-[width] duration-500" />
        </g>
        <g className="sc-bob" style={at(-2)}>
          <Box x={262} y={148} w={148} h={66} r={14} fill={ROCK} lift />
          <T x={278} y={174} size={12} w={700} fill="var(--color-rock-muted)">
            Top seller today
          </T>
          <T x={278} y={199} size={18} w={800} fill="#fff">
            Egg tarts
          </T>
        </g>
      </Scene>
    </div>
  );
}

// A made-up QR pattern: a 9×9 grid with the three corner squares left out.
const QR = Array.from({ length: 81 }, (_, i) => [i % 9, Math.floor(i / 9)]).filter(
  ([x, y]) => !((x < 3 && y < 3) || (x > 5 && y < 3) || (x < 3 && y > 5)) && (x * 7 + y * 5 + x * y) % 3 !== 0,
);

export function AttendanceScene() {
  const { ref, tick } = useTick();
  return (
    <div ref={ref}>
      <Scene w={430} h={250}>
        <Box x={40} y={20} w={156} h={250} r={24} fill={ROCK} lift />
        <Box x={48} y={28} w={140} h={240} r={18} />
        <T x={118} y={56} size={12} w={800} anchor="middle">
          Scan student ID
        </T>
        {QR.map(([x, y]) => (
          <Box key={`${x}-${y}`} x={68 + x * 11} y={78 + y * 11} w={10} h={10} r={2} fill={ROCK} />
        ))}
        {[
          [68, 78],
          [134, 78],
          [68, 144],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <rect x={x + 2} y={y + 2} width="28" height="28" rx="5" fill="none" stroke={VIOLET} strokeWidth="5" />
            <Box x={x + 11} y={y + 11} w={10} h={10} r={2} fill={VIOLET} />
          </g>
        ))}
        <rect className="lv-scan" x="60" y="78" width="116" height="4" rx="2" fill={ACCENT} />
        <Box x={64} y={194} w={108} h={30} r={15} fill="var(--color-ok-soft)" />
        <T x={118} y={214} size={12} w={800} fill="var(--color-ok)" anchor="middle">
          Checked in ✓
        </T>
        <Box x={222} y={24} w={186} h={70} r={14} lift />
        <T x={238} y={50} size={12} w={700} fill={MUTED}>
          Here now
        </T>
        <T x={238} y={80} size={26} w={800} fill={VIOLET}>
          {214 + (tick % 60)}
        </T>
        <T x={392} y={80} size={11} fill={MUTED} anchor="end">
          Example
        </T>
        <circle className="sc-ring" cx="384" cy="46" r="6" fill="#4ade80" />
        <circle cx="384" cy="46" r="6" fill="#22c55e" />
        {["Ana R. · BSIT 2", "Mark D. · BSCS 1", "Lea S. · BSIT 3"].map((t, i) => (
          <g key={t} className="fx-slide" style={at(i * 0.6)}>
            <Box x={222} y={110 + i * 44} w={186} h={36} r={12} lift />
            <circle cx="242" cy={128 + i * 44} r="9" fill={VIOLET} />
            <T x={242} y={132 + i * 44} size={11} w={800} fill="#fff" anchor="middle">
              ✓
            </T>
            <T x={260} y={133 + i * 44}>{t}</T>
          </g>
        ))}
      </Scene>
    </div>
  );
}

const WINDOWS = [
  [78, 174, 44, 46],
  [158, 174, 44, 46],
  [238, 174, 44, 46],
  [88, 268, 40, 40],
  [232, 268, 40, 40],
];

/** A guesthouse at dusk: the windows light up one by one. */
export function HouseScene({ className }: { className?: string }) {
  return (
    <Scene w={360} h={360} className={`[&_svg]:overflow-visible ${className ?? ""}`}>
      <circle cx="285" cy="74" r="30" fill="#fff" opacity=".85" />
      <path d="M-700 330H0q90-26 180-8t180-6h700v50H-700z" fill="#b9793f" opacity=".45" />
      <path d="M44 148 180 72l136 76z" fill="#6b3a1e" />
      <path d="M30 148h300v12H30zM44 238h272v12H44z" fill="#4f2a15" />
      <path d="M58 160h244v78H58z" fill="#a8683a" />
      <path d="M70 250h220v82H70z" fill="#e6cfae" />
      {WINDOWS.map(([x, y, w, h], i) => (
        <g key={`${x}-${y}`}>
          <rect className="lv-window" style={at(0.4 + i * 0.6)} x={x} y={y} width={w} height={h} rx="3" fill="#ffd98a" />
          <path d={`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`} stroke="#3b2a17" strokeWidth="3" />
        </g>
      ))}
      <path d="M156 264h48v68h-48z" fill="#5b3418" />
      <circle cx="196" cy="300" r="3" fill="#ffd98a" />
      <path d="M144 332h72v8h-72zM136 340h88v8h-88z" fill="#8a5a34" />
      <g className="sc-sway">
        <path d="M320 250v18" stroke="#4f2a15" strokeWidth="3" />
        <Box x={290} y={268} w={62} h={34} r={8} lift />
        <T x={321} y={290} size={14} w={800} fill="var(--color-ok)" anchor="middle">
          Open
        </T>
      </g>
      <g fill="#4f7a45">
        <circle cx="38" cy="312" r="24" />
        <circle cx="62" cy="326" r="16" />
      </g>
    </Scene>
  );
}
