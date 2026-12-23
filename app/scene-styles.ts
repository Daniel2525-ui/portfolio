import type { CSSProperties } from "react";

/** Card background: white fading into a colour, like the Solutions cards. */
export const wash = (tint: string): CSSProperties => ({ background: `linear-gradient(180deg, var(--color-card) 30%, ${tint} 100%)` });
export const washCard = "relative overflow-hidden rounded-[20px] border border-edge";
