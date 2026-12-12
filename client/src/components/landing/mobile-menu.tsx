"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { NavLink } from "./navbar";

// Section links for screens too narrow for the inline navbar list.
/** `account` is rendered on the server and passed in, since it reads the session. */
export function MobileMenu({
  links,
  account,
}: {
  links: NavLink[];
  account: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
        className="inline-flex size-10 items-center justify-center rounded-full text-foreground transition-colors duration-200 hover:bg-surface"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="size-5"
        >
          <path d={open ? "M18 6 6 18M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
      </button>

      {/* Positioned against the sticky header, so it spans the full width */}
      {/* Any link or button inside (logout too) closes the menu */}
      <ul
        id="mobile-menu"
        hidden={!open}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a, button"))
            setOpen(false);
        }}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-background px-4 py-2 shadow-lg sm:px-6"
      >
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="block py-3 text-base text-muted transition-colors duration-200 hover:text-foreground"
            >
              {link.label}
            </a>
          </li>
        ))}
        <li className="border-t border-border/70">{account}</li>
      </ul>
    </div>
  );
}
