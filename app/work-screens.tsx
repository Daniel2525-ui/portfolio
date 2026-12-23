import type { ReactNode } from "react";
import { ACCENT, at, Box, Bubble, MUTED, ROCK, Scene, SHADOW, T } from "./scene-kit";

// Small sample screens of the Domicilio de Villanueva booking system, one per feature, plus the "before" mess.
// The names of spaces, booking statuses and emails follow the real system. Guests and dates are samples.

const OK = "bg-ok-soft text-ok";
const LOOK = "bg-accent-soft text-accent-deep";
const row = "flex items-center justify-between gap-2.5 border-b border-page py-2.5 text-sm font-semibold last:border-0";

function Pill({ tone, children }: { tone: string; children: ReactNode }) {
  return <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${tone}`}>{children}</span>;
}

function App({ top, children }: { top: string; children: ReactNode }) {
  return (
    <div className="lv-enter overflow-hidden rounded-2xl bg-card text-ink shadow-[0_24px_44px_-26px_rgba(20,20,20,0.55)]">
      <div className="flex items-center gap-1.5 border-b border-page px-3.5 py-2.5 text-xs font-semibold text-muted">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-strata" />
        ))}
        <span className="ml-1.5">{top}</span>
        <span className="ml-auto text-[11px]">Example</span>
      </div>
      <div className="px-4 pb-3.5 pt-2.5">{children}</div>
    </div>
  );
}

function Rows({ rows }: { rows: [string, string, string][] }) {
  return rows.map(([label, status, tone], i) => (
    <div key={label} className={`${row} lv-enter`} style={at(0.15 + i * 0.14)}>
      {label}
      <Pill tone={tone}>{status}</Pill>
    </div>
  ));
}

const BOOKED = [4, 5, 11, 18, 19];
const PICKED = [12, 13];

/** Which grid columns (2–6 = Fri–Tue) each space is booked for. */
const SPACES: [string, number, number, string][] = [
  ["Unit 1", 2, 4, ACCENT],
  ["Unit 2", 3, 5, "#1e4f8a"],
  ["Garden Area", 3, 4, "var(--color-ok)"],
  ["Conference", 5, 6, "#5b3fb0"],
  ["Photo Shoot", 2, 3, "#8a5a1c"],
];
const spaceRow = "grid h-[42px] grid-cols-[96px_repeat(5,1fr)] items-center border-b border-page text-[13px] last:border-0";

/** Keyed by the feature names in PROJECTS (app/page.tsx). */
export const FEATURE_SCREENS: Record<string, { tint: string; screen: ReactNode }> = {
  "Online booking": {
    tint: "#fde3d3",
    screen: (
      <App top="Unit 1 · Pick your dates">
        <div className="grid grid-cols-7 gap-[5px]">
          {Array.from({ length: 28 }, (_, i) => (
            <span
              key={i}
              className={`grid h-9 place-items-center rounded-lg text-xs font-bold ${
                BOOKED.includes(i)
                  ? "bg-accent text-white"
                  : PICKED.includes(i)
                    ? "lv-pick bg-[#fbd3bd] text-accent-deep shadow-[0_0_0_2px_var(--color-accent)]"
                    : "bg-[#f4f1ec] text-muted"
              }`}
            >
              {i + 1}
            </span>
          ))}
        </div>
        <div className={`${row} lv-late mt-2`}>
          Dec 13–15 · 2 nights
          <Pill tone={LOOK}>Held while you pay</Pill>
        </div>
      </App>
    ),
  },
  "Payment upload": {
    tint: "#dff3e4",
    screen: (
      <App top="My reservation">
        <div className={row}>
          Unit 1 · 2 nights
          <Pill tone={LOOK}>Awaiting deposit</Pill>
        </div>
        <div className="flex items-center gap-3.5 py-3">
          <svg width="62" height="84" viewBox="0 0 62 84">
            <rect width="62" height="84" rx="9" fill="var(--color-ok-soft)" />
            <circle cx="31" cy="27" r="13" fill="#16a34a" />
            <T x={31} y={32} anchor="middle" fill="#fff" w={800} size={14}>
              ₱
            </T>
            <path d="M12 54h38M12 65h26" stroke="#9fdcb0" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <div className="flex-1 text-[13px] font-semibold">
            Payment screenshot
            <span className="mt-2 block h-2 overflow-hidden rounded-full bg-page">
              <span className="lv-grow block h-full rounded-full bg-accent" style={{ animationDuration: "1.8s", animationDelay: "0.3s" }} />
            </span>
          </div>
        </div>
        <div className={`${row} lv-late`}>
          Sent to staff
          <Pill tone={OK}>Checking your payment</Pill>
        </div>
      </App>
    ),
  },
  "Staff inbox": {
    tint: "#fdf0c4",
    screen: (
      <App top="Staff desk · Inbox">
        <Rows
          rows={[
            ["Maria · Unit 1", "Checking payment", LOOK],
            ["Joy · Garden Area", "Awaiting deposit", LOOK],
            ["Ben · Unit 2", "Confirmed", OK],
            ["Walk-in · Conference", "Confirmed", OK],
          ]}
        />
        <div className="lv-late mt-1 rounded-[10px] bg-ok-soft px-3 py-2 text-sm font-semibold text-ok">Maria’s payment confirmed ✓</div>
      </App>
    ),
  },
  "Calendar of all spaces": {
    tint: "#dde9f7",
    screen: (
      <App top="Staff desk · Calendar">
        <div className={spaceRow}>
          <span />
          {["Fri", "Sat", "Sun", "Mon", "Tue"].map((d) => (
            <span key={d} className="text-center text-xs font-semibold text-muted">
              {d}
            </span>
          ))}
        </div>
        {SPACES.map(([name, from, to, color], i) => (
          <div key={name} className={spaceRow}>
            <span className="font-bold">{name}</span>
            <span className="lv-grow mx-[3px] h-6 rounded-[7px]" style={{ gridColumn: `${from} / ${to}`, background: color, ...at(0.2 + i * 0.18) }} />
          </div>
        ))}
      </App>
    ),
  },
  "Automatic emails": {
    tint: "#ece6fb",
    screen: (
      <App top="Sent to guests">
        <Rows
          rows={["We’ve got your reservation", "Your hold ends soon", "You’re confirmed", "See you tomorrow!", "Thank you for staying"].map(
            (t): [string, string, string] => [t, "Sent ✓", OK],
          )}
        />
      </App>
    ),
  },
  "Guest reviews": {
    tint: "#fbe3ea",
    screen: (
      <App top="How was your stay?">
        <div className="flex justify-center gap-2 py-4">
          {[0, 1, 2, 3, 4].map((i) => (
            <svg key={i} viewBox="0 0 24 24" className="lv-enter w-10" style={at(0.2 + i * 0.15)}>
              <path d="M12 2l3 6.6 7.2.8-5.4 4.8 1.6 7.1L12 17.7l-6.4 3.6 1.6-7.1L1.8 9.4 9 8.6z" fill="#f6b23c" />
            </svg>
          ))}
        </div>
        <div className={row}>
          Maria S. · Unit 1<Pill tone={LOOK}>New</Pill>
        </div>
        <div className={`${row} lv-late`}>
          Approved by the owner
          <Pill tone={OK}>On the website ✓</Pill>
        </div>
      </App>
    ),
  },
};

const ASKS = ["Dec 13 free pa?", "how about the 20th?", "sent na po, pls check", "is my room ok?"];
const LEDGER = ["Maria 13–14?", "Joy event ??", "walk-in lunch"];

/** How it ran before: chats, a notebook and a payment screenshot from someone. */
export function BeforeScene() {
  return (
    <Scene w={440} h={400}>
      <g transform="rotate(-4 130 190)" filter={SHADOW}>
        <Box x={16} y={60} w={218} h={290} r={18} />
        <Box x={16} y={60} w={218} h={40} r={18} fill={ROCK} />
        <rect x="16" y="82" width="218" height="18" fill={ROCK} />
        <T x={34} y={86} w={800} fill="#fff">
          Messages
        </T>
      </g>
      {ASKS.map((t, i) => (
        <Bubble key={t} x={28} y={116 + i * 52} text={t} delay={i * 0.9} />
      ))}
      <g transform="rotate(5 330 120)" filter={SHADOW}>
        <Box x={262} y={40} w={150} h={170} r={8} fill="#fffdf7" />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M262 ${80 + i * 32}h150`} stroke="#d6e4f0" strokeWidth="1.4" />
        ))}
        {LEDGER.map((t, i) => (
          <T key={t} x={276} y={75 + i * 32} hand size={20} fill="#2b3a67">
            {t}
          </T>
        ))}
        <T x={276} y={171} hand size={22} w={700} fill={ACCENT}>
          who paid?
        </T>
      </g>
      <g className="sc-bob">
        <g transform="rotate(-6 340 290)" filter={SHADOW}>
          <Box x={290} y={232} w={96} h={128} r={12} />
          <circle cx="338" cy="272" r="18" fill="#16a34a" />
          <T x={338} y={278} anchor="middle" size={16} w={800} fill="#fff">
            ₱
          </T>
          <T x={338} y={312} anchor="middle" size={11} w={700} fill={MUTED}>
            screenshot
          </T>
          <T x={338} y={330} anchor="middle" size={12} w={800} fill={ACCENT}>
            from whom?
          </T>
        </g>
      </g>
      <g className="sc-pulse">
        <circle cx="236" cy="58" r="19" fill={ACCENT} />
        <T x={236} y={64} anchor="middle" size={15} w={800} fill="#fff">
          17
        </T>
      </g>
    </Scene>
  );
}
