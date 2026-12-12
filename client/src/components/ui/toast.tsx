"use client";

import { useEffect, useSyncExternalStore } from "react";

type ToastKind = "success" | "error" | "info";

type Toast = {
  id: number;
  kind: ToastKind;
  title: string;
  description?: string;
};

const DURATION_MS = 5000;

// A tiny module-level store. <Toaster /> lives in the root layout, so a toast
// raised before router.push() is still shown on the next page.
let toasts: Toast[] = [];
let nextId = 1;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function dismiss(id: number) {
  toasts = toasts.filter((t) => t.id !== id);
  emit();
}

function show(kind: ToastKind, title: string, description?: string) {
  const toast = { id: nextId++, kind, title, description };
  toasts = [...toasts.slice(-2), toast]; // keep at most three on screen
  emit();
  return toast.id;
}

export const toast = {
  success: (title: string, description?: string) => show("success", title, description),
  error: (title: string, description?: string) => show("error", title, description),
  info: (title: string, description?: string) => show("info", title, description),
  dismiss,
};

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Snapshots must return the same reference until something changes, or React
// re-renders forever. The server always sees no toasts.
const NO_TOASTS: Toast[] = [];
const getSnapshot = () => toasts;
const getServerSnapshot = () => NO_TOASTS;

const kindStyles: Record<ToastKind, { ring: string; icon: string; path: string }> = {
  success: { ring: "border-primary/40", icon: "bg-primary/10 text-primary", path: "m5 12 5 5L20 7" },
  error: { ring: "border-red-500/40", icon: "bg-red-500/10 text-red-700", path: "M12 8v5M12 16h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z" },
  info: { ring: "border-border", icon: "bg-background text-foreground", path: "M12 11v5M12 8h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z" },
};

function ToastItem({ item }: { item: Toast }) {
  useEffect(() => {
    const timer = setTimeout(() => dismiss(item.id), DURATION_MS);
    return () => clearTimeout(timer);
  }, [item.id]);

  const style = kindStyles[item.kind];

  return (
    <li
      // Errors interrupt; other toasts wait for the screen reader to finish
      role={item.kind === "error" ? "alert" : "status"}
      className={`toast-in pointer-events-auto flex w-full items-start gap-3 rounded-2xl border bg-surface p-4 shadow-[0_16px_40px_rgba(14,46,32,0.16)] ${style.ring}`}
    >
      <span className={`flex size-8 shrink-0 items-center justify-center rounded-full ${style.icon}`}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="size-4.5">
          <path d={style.path} />
        </svg>
      </span>
      <div className="min-w-0 flex-1 pt-1">
        <p className="text-sm font-medium text-foreground">{item.title}</p>
        {item.description && (
          <p className="mt-0.5 text-sm leading-relaxed text-muted">{item.description}</p>
        )}
      </div>
      <button
        type="button"
        onClick={() => dismiss(item.id)}
        aria-label="ปิดการแจ้งเตือน"
        className="-m-1 flex size-8 shrink-0 items-center justify-center rounded-full text-muted transition-colors duration-200 hover:bg-background hover:text-foreground"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-4">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
    </li>
  );
}

/** Renders the toast stack. Mount once, in the root layout. */
export function Toaster() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <ol
      aria-label="การแจ้งเตือน"
      className="pointer-events-none fixed inset-x-4 top-4 z-[100] flex flex-col gap-2 sm:inset-x-auto sm:right-6 sm:top-6 sm:w-96"
    >
      {items.map((item) => (
        <ToastItem key={item.id} item={item} />
      ))}
    </ol>
  );
}
