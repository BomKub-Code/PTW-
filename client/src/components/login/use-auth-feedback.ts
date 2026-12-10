"use client";

import { useCallback, useState } from "react";
import type { AuthStatus } from "./auth-status";

/** Tracks a form's status and restarts the shake on every new error. */
export function useAuthFeedback() {
  const [status, setStatus] = useState<AuthStatus>("idle");
  const [shakes, setShakes] = useState(0);

  const onStatus = useCallback((next: AuthStatus) => {
    setStatus(next);
    if (next === "error") setShakes((count) => count + 1);
  }, []);

  const shakeClass =
    status === "error" ? (shakes % 2 ? "shake-a" : "shake-b") : "";

  return { status, onStatus, shakeClass };
}
