import type { CSSProperties } from "react";

/** Inline style that delays a CSS animation, for staggering siblings. */
export function delay(ms: number): CSSProperties {
  return { "--delay": `${ms}ms` } as CSSProperties;
}
