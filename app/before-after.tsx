"use client";

import { ToggleButton, ToggleButtonGroup } from "@heroui/react";
import { useState } from "react";

const toggle =
  "h-10 rounded-[10px] bg-transparent px-5 text-[15px] font-bold text-rock-muted hover:text-white data-[selected=true]:bg-rock-accent data-[selected=true]:text-rock data-[selected=true]:hover:text-rock";

/** One switch between how the business ran before and how it runs now. Starts on "After". */
export function BeforeAfter({ before, now }: { before: string; now: string }) {
  const [shown, setShown] = useState<"now" | "before">("now");

  return (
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
      <p key={shown} aria-live="polite" className="fade-in max-w-[60ch] text-lg leading-relaxed text-rock-text">
        {shown === "now" ? now : before}
      </p>
    </div>
  );
}
