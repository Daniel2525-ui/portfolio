"use client";

import { Accordion } from "@heroui/react";
import { useState, type ReactNode } from "react";
import { FaqScene, type FaqSceneName } from "./faq-scenes";

// HeroUI Accordion: keyboard support, screen-reader states and the smooth open/close come with it.
// One answer open at a time, the first open on arrival. The dark card beside the list draws the open answer;
// when stacked, the drawing sits inside the answer instead.
export function Faq({
  faqs,
  intro,
  ask,
}: {
  faqs: { q: string; a: string; icon: string; scene: FaqSceneName }[];
  intro: ReactNode;
  ask: ReactNode;
}) {
  const [open, setOpen] = useState<string | null>(faqs[0].q);
  // Closing an answer keeps its drawing up, so the card never goes blank.
  const [drawn, setDrawn] = useState(faqs[0].scene);

  return (
    <div className="grid gap-8 @2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]">
    <div className="flex flex-col items-start gap-4 @2xl:sticky @2xl:top-12 @2xl:self-start">
      {intro}
      <div className="mt-2 w-full overflow-hidden rounded-[20px] bg-rock text-rock-text">
        <FaqScene name={drawn} className="hidden @2xl:block" />
        {ask}
      </div>
    </div>
    <Accordion
      hideSeparator
      expandedKeys={open ? [open] : []}
      onExpandedChange={(keys) => {
        const next = [...keys].map(String)[0] ?? null;
        setOpen(next);
        const faq = faqs.find((f) => f.q === next);
        if (faq) setDrawn(faq.scene);
      }}
      className="flex flex-col gap-3 self-start"
    >
      {faqs.map((f) => (
        <Accordion.Item
          key={f.q}
          id={f.q}
          className="group rounded-2xl border border-edge bg-card px-5 transition-colors hover:border-accent/40 has-[[aria-expanded=true]]:border-accent/40"
        >
          <Accordion.Heading>
            <Accordion.Trigger className="flex min-h-16 w-full items-center gap-4 px-0 py-3 text-left text-[17px] font-semibold text-ink hover:bg-transparent">
              <span
                aria-hidden="true"
                className="hidden size-10 shrink-0 items-center justify-center rounded-xl bg-page sm:flex text-accent-ink transition-colors group-has-[[aria-expanded=true]]:bg-accent group-has-[[aria-expanded=true]]:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={f.icon} />
                </svg>
              </span>
              <span className="flex-1">{f.q}</span>
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-edge">
                {/* A plus that turns into a cross when open. */}
                <Accordion.Indicator className="ms-0 size-3.5 text-accent-ink data-[expanded=true]:rotate-45">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M8 2v12M2 8h12" />
                  </svg>
                </Accordion.Indicator>
              </span>
            </Accordion.Trigger>
          </Accordion.Heading>
          <Accordion.Panel>
            <Accordion.Body className="px-0 pb-5 pr-2 pt-0 text-[15px] leading-relaxed text-muted sm:pl-14">
              {f.a}
              {open === f.q && <FaqScene name={f.scene} className="mt-4 max-w-[420px] rounded-2xl bg-rock @2xl:hidden" />}
            </Accordion.Body>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion>
    </div>
  );
}
