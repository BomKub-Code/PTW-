import { previewPermit } from "./content";
import { delay } from "./motion";
import { StepMarker, stepStatusLabel } from "./step-marker";

// Illustrative permit card shown beside the hero copy. Static sample data only.
export function PermitPreview() {
  const { number, status, fields, steps } = previewPermit;

  return (
    <div
      aria-label="ตัวอย่างใบอนุญาตทำงาน"
      role="img"
      className="rounded-3xl border border-border bg-surface p-5 sm:p-7 shadow-[0_24px_48px_rgba(14,46,32,0.08)]"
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

      <div className="mt-5 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
        {fields.map((field) => (
          <div
            key={field.label}
            className="rounded-xl bg-background px-4 py-3.5"
          >
            <p className="text-xs text-muted">{field.label}</p>
            <p className="mt-1 text-[15px] font-medium">{field.value}</p>
          </div>
        ))}
      </div>

      <p className="mb-3 mt-6 text-sm font-medium text-muted">ลำดับการอนุมัติ</p>
      <ol className="flex flex-col gap-2.5">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="animate-fade-up flex items-center gap-3"
            style={delay(650 + index * 120)}
          >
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
              {stepStatusLabel[step.status]}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
