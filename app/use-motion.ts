"use client";

import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

const REDUCED = "(prefers-reduced-motion: reduce)";

function onReducedChange(cb: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", cb);
  return () => query.removeEventListener("change", cb);
}

/** True when the visitor has asked their device for less motion. Follows changes live. */
export function useReducedMotion() {
  return useSyncExternalStore(onReducedChange, () => window.matchMedia(REDUCED).matches, () => false);
}

/** True while at least `threshold` of the element is on screen. Used to pause loops off screen. */
export function useOnScreen(ref: RefObject<Element | null>, threshold = 0.6) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return visible;
}

// One site-wide "pause animations" switch (WCAG 2.2.2), shared by every looping animation.
// shortcut: not remembered across visits; store it in localStorage if visitors ask.
let paused = false;
const listeners = new Set<() => void>();

function onPausedChange(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function usePausedMotion() {
  return useSyncExternalStore(onPausedChange, () => paused, () => false);
}

export function toggleMotion() {
  paused = !paused;
  listeners.forEach((cb) => cb());
}
