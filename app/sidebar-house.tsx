import { usePausedMotion } from "./use-motion";

/** The house that goes up in the sidebar as the visitor moves down the page. Decorative.
 *  Hidden on screens too short to fit it under the menu. */
export function SidebarHouse({ step }: { step: number }) {
  const paused = usePausedMotion();
  const part = (n: number) => `part ${step >= n ? "in" : ""}`;

  return (
    <svg
      viewBox="0 0 420 400"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className={`sidehouse absolute inset-x-0 bottom-0 hidden h-[clamp(400px,58vh,470px)] w-full lg:[@media(min-height:640px)]:block ${
        step === 5 ? "lit" : ""
      } ${paused ? "motion-paused" : ""}`}
    >
      <defs>
        <linearGradient id="sidehouse-dusk" x2="0" y2="1">
          <stop stopColor="var(--color-rock)" />
          <stop offset=".55" stopColor="#7d3414" />
          <stop offset="1" stopColor="#f08a4b" />
        </linearGradient>
      </defs>
      <rect className="dusk" width="420" height="400" fill="url(#sidehouse-dusk)" />
      <path d="M0 296q70-34 150-14t150-10 120 0v128H0z" fill="#4c2412" />

      {/* The plan, gone once the roof is on. */}
      <path
        className={`plan ${step >= 3 ? "opacity-0" : ""}`}
        d="M96 162 210 88l114 74M116 162h188v68H116zM104 230h212v86H104zM90 316h240v18H90zM190 254h40v62"
        stroke="#8d7c66"
        strokeWidth="1.5"
        strokeDasharray="5 6"
        fill="none"
      />

      {/* About: the ground floor slab */}
      <g className={part(0)}>
        <rect x="88" y="314" width="244" height="20" rx="3" fill="#cbb79c" />
        <path d="M128 314v20M172 314v20M216 314v20M260 314v20M300 314v20" stroke="#a08c70" strokeWidth="2" />
      </g>
      {/* Solutions: walls */}
      <g className={part(1)}>
        <rect x="104" y="230" width="212" height="84" fill="#efd9b8" />
        <rect x="116" y="162" width="188" height="62" fill="#b06c3f" />
        <path d="M116 178h188M116 194h188M116 210h188" stroke="#94562f" strokeWidth="2" />
        <rect x="98" y="222" width="224" height="10" rx="2" fill="#5b2e17" />
      </g>
      {/* Work: windows, lit one after another at the end */}
      <g className={part(2)}>
        {[
          [134, 176, 34, 34],
          [193, 176, 34, 34],
          [252, 176, 34, 34],
          [124, 248, 42, 38],
          [254, 248, 42, 38],
        ].map(([x, y, width, height], i) => (
          <rect
            key={`${x}-${y}`}
            className="pane"
            style={{ transitionDelay: `${i * 0.15}s` }}
            {...{ x, y, width, height }}
            rx="3"
          />
        ))}
        <path
          d="M151 176v34M134 193h34M210 176v34M193 193h34M269 176v34M252 193h34M145 248v38M124 267h42M275 248v38M254 267h42"
          stroke="#3b2113"
          strokeWidth="3"
        />
      </g>
      {/* Process: roof and chimney */}
      <g className={part(3)}>
        <path d="M262 88h20v44h-20z" fill="#94401c" />
        <path d="M258 82h28v9h-28z" fill="#6e2a0a" />
        <path d="M86 164 210 84l124 80z" fill="var(--color-accent)" />
        <path d="M86 164 210 84l124 80h-22L210 99 108 164z" fill="var(--color-accent-deep)" />
      </g>
      {/* FAQ: door and steps */}
      <g className={part(4)}>
        <path d="M190 252h40v62h-40z" fill="#17616a" />
        <path d="M196 259h28v18h-28zM196 283h28v24h-28z" fill="#0f4a52" />
        <circle cx="224" cy="284" r="2.5" fill="#ffdc8c" />
        <path d="M182 314h56v8h-56zM174 322h72v9h-72z" fill="#dcc8a8" />
      </g>
      {/* Contact: garden and the open sign */}
      <g className={`${part(5)} rise`}>
        <g fill="#55703d">
          <circle cx="58" cy="306" r="28" />
          <circle cx="34" cy="322" r="20" />
          <circle cx="366" cy="314" r="24" />
        </g>
        <path d="M336 262v66" stroke="#5b2e17" strokeWidth="4" />
        <rect x="308" y="258" width="58" height="28" rx="6" fill="#fff" />
        <text x="337" y="277" textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--color-ok)">
          Open
        </text>
      </g>
      <g className="smoke">
        {[0, 1.3, 2.6].map((d) => (
          <circle key={d} cx="272" cy="75" r="6" style={{ animationDelay: `${d}s` }} />
        ))}
      </g>

      <path d="M0 338q90-14 210-6t210-6v74H0z" fill="#a8400f" />
      <path d="M0 362q110-18 220-4t200-10v52H0z" fill="#7d2f0c" />
      <path d="M0 384q120-12 230 0t190-8v24H0z" fill="#54200a" />
    </svg>
  );
}
