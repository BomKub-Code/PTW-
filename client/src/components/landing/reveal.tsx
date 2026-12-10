"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Delay in ms before this element animates in, for staggering siblings. */
  delay?: number;
  as?: "div" | "li";
};

/** Fades and slides its children in the first time they scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.visible = "true";
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const props = {
    "data-reveal": "",
    className,
    style: { "--delay": `${delay}ms` } as CSSProperties,
  };

  return as === "li" ? (
    <li ref={ref as RefObject<HTMLLIElement>} {...props}>
      {children}
    </li>
  ) : (
    <div ref={ref as RefObject<HTMLDivElement>} {...props}>
      {children}
    </div>
  );
}
