"use client";

import { Accordion } from "@heroui/react";

// HeroUI Accordion: keyboard support, screen-reader states and the smooth open/close come with it.
// One answer open at a time, the first open on arrival.
export function Faq({ faqs }: { faqs: { q: string; a: string; icon: string }[] }) {
  return (
    <Accordion hideSeparator defaultExpandedKeys={[faqs[0].q]} className="flex flex-col gap-3">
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
            <Accordion.Body className="px-0 pb-5 pr-2 pt-0 text-[15px] leading-relaxed text-muted sm:pl-14">{f.a}</Accordion.Body>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}
