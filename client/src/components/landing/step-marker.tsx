export type StepStatus = "done" | "current" | "pending";

export const stepStatusLabel: Record<StepStatus, string> = {
  done: "เสร็จแล้ว",
  current: "กำลังดำเนินการ",
  pending: "ยังไม่เริ่ม",
};

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-3.5"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function StepMarker({ status, index }: { status: StepStatus; index: number }) {
  if (status === "done") {
    return (
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <CheckIcon />
      </span>
    );
  }

  if (status === "current") {
    return (
      <span className="relative flex size-7 shrink-0 items-center justify-center">
        <span
          aria-hidden="true"
          className="animate-pulse-ring absolute inset-0 rounded-full bg-accent"
        />
        <span className="relative flex size-7 items-center justify-center rounded-full border-2 border-accent bg-surface text-xs font-semibold text-accent">
          {index + 1}
        </span>
      </span>
    );
  }

  return (
    <span className="flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-border text-xs font-semibold text-muted">
      {index + 1}
    </span>
  );
}
