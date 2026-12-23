import type { ReactNode } from "react";
import { ACCENT, at, Box, Bubble, Mark, MUTED, Scene, SHADOW, T } from "./scene-kit";

// A drawn answer for each question. Keyed by `scene` in FAQS (app/page.tsx). Drawn for a dark card.

const PAPER = "M92 142h136v78l-11-7-11 7-12-7-11 7-11-7-12 7-11-7-11 7-12-7-11 7-12-7-11 7z";

export type FaqSceneName = "person" | "plain" | "price" | "own" | "after";

const ART: Record<FaqSceneName, { glow: string; art: ReactNode }> = {
  person: {
    glow: "#f97316",
    art: (
      <>
        {["First talk", "Building it", "After launch"].map((t, i) => (
          <g key={t}>
            <path d={`M96 120C140 120 130 ${64 + i * 56} 168 ${64 + i * 56}`} fill="none" stroke="#5a5146" strokeWidth="2.5" />
            <g className="sc-pop" style={at(i * 0.7)}>
              <Box x={168} y={46 + i * 56} w={132} h={36} r={13} lift />
              <T x={184} y={69 + i * 56} size={14} w={700}>
                {t}
              </T>
            </g>
          </g>
        ))}
        <circle className="sc-ring" cx="66" cy="120" r="34" fill={ACCENT} />
        <g className="sc-pulse">
          <Mark x={32} y={86} size={68} />
        </g>
        <T x={66} y={182} size={16} w={800} fill="#fff" anchor="middle">
          Erle
        </T>
      </>
    ),
  },
  plain: {
    glow: "#facc15",
    art: (
      <>
        <Box x={34} y={44} w={252} h={60} r={14} fill="var(--color-rock-raised)" />
        <T x={160} y={80} size={15} w={700} fill="var(--color-rock-muted)" anchor="middle">
          Real-time availability sync
        </T>
        <path className="lv-strike" d="M58 76H262" pathLength={120} stroke={ACCENT} strokeWidth="3" strokeLinecap="round" />
        <path className="sc-bob" d="M160 114v20m-8-8 8 8 8-8" stroke="var(--color-rock-accent)" strokeWidth="3" fill="none" strokeLinecap="round" />
        <g className="fx-hit">
          <Box x={34} y={146} w={252} h={58} r={14} lift />
          <T x={160} y={181} size={15} w={800} anchor="middle">
            “Guests see which days are free.”
          </T>
        </g>
      </>
    ),
  },
  price: {
    glow: "#22c55e",
    art: (
      <>
        <Bubble x={20} y={48} text="Here’s what we need…" />
        <Mark x={276} y={92} size={26} />
        <Bubble x={268} y={92} text="Got it. Here you go:" me delay={1} dark="#3a3228" />
        <g className="sc-bob">
          <g transform="rotate(-3 160 180)" filter={SHADOW}>
            <path d={PAPER} fill="#fff" />
            <T x={108} y={166} size={14} w={800}>
              Your price
            </T>
            <T x={108} y={186} size={12} fill={MUTED}>
              after a short talk
            </T>
          </g>
        </g>
      </>
    ),
  },
  own: {
    glow: "#3b82f6",
    art: (
      <>
        <Box x={46} y={60} w={170} h={140} r={14} lift />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={62 + i * 12} cy="76" r="4" fill="var(--color-strata)" />
        ))}
        <Box x={60} y={92} w={142} h={42} r={9} fill="#1e4f8a" />
        <T x={131} y={118} w={800} fill="#fff" anchor="middle">
          yourbusiness.com
        </T>
        <T x={62} y={160} size={12} fill={MUTED}>
          Runs under
        </T>
        <T x={62} y={180} size={15} w={800} fill="var(--color-ok)">
          Your name ✓
        </T>
        <g className="sc-sway">
          <path d="M240 84v28" stroke="var(--color-rock-muted)" strokeWidth="3" />
          <g fill="none" stroke="#f6c04e" strokeWidth="9">
            <circle cx="240" cy="130" r="17" />
            <path d="M240 147v52M240 180h16M240 196h13" />
          </g>
        </g>
      </>
    ),
  },
  after: {
    glow: "#8b5cf6",
    art: ["Launch day", "Team shown how", "Fixes and changes"].map((t, i) => (
      <g key={t} className="sc-pop" style={at(i * 0.7)}>
        <Box x={40 + i * 22} y={48 + i * 52} w={196} h={40} r={13} lift />
        <circle cx={62 + i * 22} cy={68 + i * 52} r="10" fill={i < 2 ? "#22c55e" : ACCENT} />
        <T x={62 + i * 22} y={72 + i * 52} size={12} w={800} fill="#fff" anchor="middle">
          {i < 2 ? "✓" : "↻"}
        </T>
        <T x={82 + i * 22} y={73 + i * 52} size={14} w={700}>
          {t}
        </T>
      </g>
    )),
  },
};

export function FaqScene({ name, className = "" }: { name: FaqSceneName; className?: string }) {
  return (
    <div className={`relative isolate overflow-hidden ${className}`}>
      <div
        aria-hidden="true"
        className="absolute -right-[45%] -top-[45%] -z-10 aspect-square w-[110%] rounded-full opacity-40"
        style={{ background: `radial-gradient(${ART[name].glow}, transparent 65%)` }}
      />
      <Scene key={name} w={320} h={232} className="lv-enter">
        {ART[name].art}
      </Scene>
    </div>
  );
}
