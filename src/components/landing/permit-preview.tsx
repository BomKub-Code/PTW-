import { previewPermit } from "./content";

type StepStatus = "done" | "current" | "pending";

const statusLabel: Record<StepStatus, string> = {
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

function StepMarker({ status, index }: { status: StepStatus; index: number }) {
  if (status === "done") {
    return (
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <CheckIcon />
      </span>
    );
  }

  return (
    <span
      className={
        "flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold " +
        (status === "current"
          ? "border-accent text-accent"
          : "border-border text-muted")
      }
    >
      {index + 1}
    </span>
  );
}

// Illustrative permit card shown beside the hero copy. Static sample data only.
export function PermitPreview() {
  const { number, status, fields, steps } = previewPermit;

  return (
    <div
      aria-label="ตัวอย่างใบอนุญาตทำงาน"
      role="img"
      className="rounded-3xl border border-border bg-surface p-7 shadow-[0_24px_48px_rgba(14,46,32,0.08)]"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-muted">ใบอนุญาตทำงาน</p>
          <p className="mt-0.5 text-xl font-semibold">{number}</p>
        </div>
        <span className="rounded-full bg-accent/15 px-3.5 py-1.5 text-sm font-medium text-accent">
          {status}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        {fields.map((field) => (
          <div key={field.label} className="rounded-xl bg-background px-4 py-3.5">
            <p className="text-xs text-muted">{field.label}</p>
            <p className="mt-1 text-[15px] font-medium">{field.value}</p>
          </div>
        ))}
      </div>

      <p className="mb-3 mt-6 text-sm font-medium text-muted">ลำดับการอนุมัติ</p>
      <ol className="flex flex-col gap-2.5">
        {steps.map((step, index) => (
          <li key={step.title} className="flex items-center gap-3">
            <StepMarker status={step.status} index={index} />
            <span
              className={
                "flex-1 text-[15px] " +
                (step.status === "current"
                  ? "font-medium"
                  : step.status === "pending"
                    ? "text-muted"
                    : "")
              }
            >
              {step.title}
            </span>
            <span
              className={
                "text-sm " +
                (step.status === "current" ? "text-accent" : "text-muted")
              }
            >
              {statusLabel[step.status]}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
