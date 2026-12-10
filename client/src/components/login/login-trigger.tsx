"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useLoginModal } from "./login-modal";

type LoginTriggerProps = {
  className?: string;
  children: ReactNode;
};

// Opens the login modal. Without JavaScript, or with a modifier key / middle click,
// the link still goes to the /login page.
export function LoginTrigger({ className, children }: LoginTriggerProps) {
  const { open } = useLoginModal();

  return (
    <Link
      href="/login"
      className={className}
      onClick={(event) => {
        if (
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          event.button !== 0
        ) {
          return;
        }
        event.preventDefault();
        open();
      }}
    >
      {children}
    </Link>
  );
}
