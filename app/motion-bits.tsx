"use client";

import { MotionConfig, motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "./use-motion";

const spring = { type: "spring", stiffness: 260, damping: 22 } as const;

/** Site-wide: Motion skips movement (keeps fades) for visitors who ask their device for less motion. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Hero headline: each word springs up into place, one after another. Words from `accentFrom` on are orange. */
export function Headline({ words, accentFrom, className }: { words: string[]; accentFrom: number; className: string }) {
  return (
    <h2 className={className}>
      {words.map((word, i) => (
        <span key={word}>
          <motion.span
            className={`inline-block ${i >= accentFrom ? "text-accent" : ""}`}
            initial={{ opacity: 0, y: 40, rotate: 4 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ ...spring, delay: 0.05 + i * 0.07 }}
          >
            {word}
          </motion.span>{" "}
        </span>
      ))}
    </h2>
  );
}

/** A link that leans a few pixels toward the cursor and springs back when it leaves. */
export function MagneticLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 300, damping: 18 });
  const y = useSpring(0, { stiffness: 300, damping: 18 });

  return (
    <motion.a
      href={href}
      className={className}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.18);
        y.set((e.clientY - r.top - r.height / 2) * 0.3);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.a>
  );
}

/** Grows its content from 92% to full size as it scrolls into the middle of the screen. */
export function ScrollScale({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);

  return (
    <motion.div ref={ref} className={className} style={reduced ? undefined : { scale, transformOrigin: "top center" }}>
      {children}
    </motion.div>
  );
}
