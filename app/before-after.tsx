"use client";

import { ToggleButton, ToggleButtonGroup } from "@heroui/react";
import { useState } from "react";
import { useStill } from "./scene-kit";
import { BeforeScene, FEATURE_SCREENS } from "./work-screens";

const toggle =
  "h-11 rounded-[10px] bg-transparent px-5 text-[15px] font-bold text-rock-muted hover:text-white data-[selected=true]:bg-rock-accent data-[selected=true]:text-rock data-[selected=true]:hover:text-rock";

/** One switch between how the business ran before and how it runs now, each with a picture. Starts on "After",
 *  where the features take turns on screen until the visitor picks one. */
export function BeforeAfter({ before, now, pains, features }: { before: string; now: string; pains: string[]; features: string[] }) {
  const [shown, setShown] = useState<"now" | "before">("now");
  const [feature, setFeature] = useState(0);
  const [held, setHeld] = useState(false);
  const { ref, still } = useStill();
  const current = FEATURE_SCREENS[features[feature]];

  return (
    <div ref={ref} className={`grid gap-8 @2xl:grid-cols-[1fr_1.1fr] ${still ? "motion-paused" : ""}`}>
      <div className="flex flex-col gap-4">
        <ToggleButtonGroup
          aria-label="Show the business before or after"
          selectionMode="single"
          disallowEmptySelection
          selectedKeys={[shown]}
          onSelectionChange={(keys) => setShown([...keys][0] as "now" | "before")}
          isDetached
          className="self-start gap-1 rounded-xl bg-rock-raised p-1"
        >
          <ToggleButton id="now" className={toggle}>
            After
          </ToggleButton>
          <ToggleButton id="before" className={toggle}>
            Before
          </ToggleButton>
        </ToggleButtonGroup>
        <p key={shown} aria-live="polite" className="fade-in max-w-[60ch] text-[17px] leading-relaxed text-rock-text">
          {shown === "now" ? now : before}
        </p>
        {shown === "now" ? (
          <ul className="mt-auto grid grid-cols-2 gap-1.5">
            {features.map((f, i) => (
              <li key={f} className="flex">
                <button
                  type="button"
                  aria-pressed={i === feature}
                  onClick={() => {
                    setFeature(i);
                    setHeld(true);
                  }}
                  className={`relative min-h-11 w-full overflow-hidden rounded-xl bg-rock-raised px-3.5 py-2 text-left text-sm font-semibold transition-colors hover:text-white ${
                    i === feature ? "text-white" : "text-rock-muted"
                  }`}
                >
                  {/* Fills while its screen shows; when full, the next feature takes its turn. */}
                  {i === feature && (
                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 bg-accent ${held ? "" : "lv-turn"}`}
                      onAnimationEnd={() => setFeature((feature + 1) % features.length)}
                    />
                  )}
                  <span className="relative">{f}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="mt-auto grid gap-1.5">
            {pains.map((p) => (
              <li key={p} className="rounded-xl border border-dashed border-[#5a5146] px-3.5 py-2.5 text-sm font-semibold text-rock-muted">
                {p}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div
        aria-hidden="true"
        className="flex h-[400px] flex-col justify-center overflow-hidden rounded-[20px]"
        style={{ background: `linear-gradient(180deg, #fff 0%, ${shown === "now" ? current.tint : "#f6c9ae"} 100%)` }}
      >
        {shown === "now" ? (
          <div key={feature} className="px-4 sm:px-7">
            {current.screen}
          </div>
        ) : (
          <div className="lv-enter mx-auto w-full max-w-[440px]">
            <BeforeScene />
          </div>
        )}
      </div>
    </div>
  );
}
