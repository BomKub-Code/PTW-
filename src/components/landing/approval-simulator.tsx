"use client";

import { useReducer } from "react";
import { stages, workTypes } from "./simulator-data";
import {
  DONE,
  LAST_STEP,
  PERMIT_NUMBER,
  controlsFor,
  initialState,
  reducer,
  stepStatus,
  type LogTone,
} from "./simulator-state";
import { StepMarker } from "./step-marker";
import { btnPrimary, btnSecondary } from "./styles";

const toneDot: Record<LogTone, string> = {
  neutral: "bg-muted",
  good: "bg-primary",
  warn: "bg-accent",
};

const disabledFx = "disabled:cursor-not-allowed disabled:opacity-50";
const actionBtn = btnPrimary + " mt-4 w-full sm:w-auto";

// Interactive permit card shown in the hero. The visitor plays each role in turn
// and walks one permit from request to close. Demo only, nothing is saved.
export function ApprovalSimulator() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const current = stages[state.stage];
  const controls = controlsFor(state.workType);
  const workTypeLabel = workTypes.find((w) => w.id === state.workType)?.label;
  const isDone = state.stage === DONE;
  const status =
    state.returned && state.stage === 1 ? "ส่งกลับแก้ไข" : current.status;

  return (
    <div className="rounded-3xl border border-border bg-surface p-6 shadow-[0_24px_48px_rgba(14,46,32,0.08)] sm:p-7">
      {/* Permit header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-muted">ใบอนุญาตทำงาน · ทดลองใช้</p>
          <p className="mt-0.5 text-xl font-semibold">{PERMIT_NUMBER}</p>
        </div>
        <span
          role="status"
          className={
            "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-300 " +
            (isDone || state.stage === LAST_STEP
              ? "bg-primary/15 text-primary"
              : state.stage === 0
                ? "bg-background text-muted"
                : "bg-accent/15 text-accent")
          }
        >
          {status}
        </span>
      </div>

      {/* Approval steps */}
      <ol className="mt-5 flex flex-col gap-2.5">
        {stages.slice(0, DONE).map((s, index) => {
          const stepState = stepStatus(state.stage, index);
          return (
            <li key={s.step} className="flex items-center gap-3">
              <StepMarker status={stepState} index={index} />
              <span
                className={
                  "flex-1 text-[15px] " +
                  (stepState === "current"
                    ? "font-medium"
                    : stepState === "pending"
                      ? "text-muted"
                      : "")
                }
              >
                {s.step}
              </span>
              <span className="text-sm text-muted">{s.role}</span>
            </li>
          );
        })}
      </ol>

      {/* What the current role can do. key restarts the entrance animation per stage. */}
      <div
        key={state.stage}
        className="animate-fade-up mt-5 rounded-2xl bg-background p-5"
      >
        {!isDone && (
          <p className="text-xs text-muted">
            ขั้นที่ {state.stage + 1}/{DONE} · คุณเล่นเป็น{" "}
            <span className="font-medium text-primary">{current.role}</span>
          </p>
        )}
        <p className="mt-1 font-medium">
          {isDone ? "ปิดใบอนุญาตเรียบร้อย" : current.instruction}
        </p>

        {state.stage === 0 && (
          <fieldset className="mt-3">
            <legend className="sr-only">ประเภทงาน</legend>
            <div className="grid grid-cols-2 gap-2">
              {workTypes.map((w) => {
                const selected = state.workType === w.id;
                return (
                  <button
                    key={w.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => dispatch({ type: "selectWorkType", id: w.id })}
                    className={
                      "min-h-11 rounded-xl border px-3 py-2 text-left text-sm transition-colors duration-200 " +
                      (selected
                        ? "border-primary bg-primary/10 font-medium text-primary"
                        : "border-border bg-surface hover:border-primary/60")
                    }
                  >
                    {w.label}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              disabled={!state.workType}
              onClick={() => dispatch({ type: "submit" })}
              className={actionBtn + " " + disabledFx}
            >
              ยื่นคำขอ
            </button>
          </fieldset>
        )}

        {state.stage === 1 && (
          <fieldset className="mt-3">
            <legend className="sr-only">มาตรการควบคุม: {workTypeLabel}</legend>
            {state.returned && (
              <p className="mb-2 rounded-xl bg-accent/15 px-3 py-2 text-sm text-accent">
                ผู้อนุมัติส่งกลับมาให้ประเมินใหม่
              </p>
            )}
            <div className="flex flex-col gap-2">
              {controls.map((control) => (
                <label
                  key={control}
                  className="flex min-h-11 items-center gap-3 rounded-xl border border-border bg-surface px-3 py-2 text-sm transition-colors duration-200 has-[:checked]:border-primary has-[:checked]:bg-primary/5"
                >
                  <input
                    type="checkbox"
                    checked={state.checked.includes(control)}
                    onChange={() => dispatch({ type: "toggleControl", control })}
                    className="size-4 accent-primary"
                  />
                  {control}
                </label>
              ))}
            </div>
            <button
              type="button"
              disabled={state.checked.length < controls.length}
              onClick={() => dispatch({ type: "confirmAssessment" })}
              className={actionBtn + " " + disabledFx}
            >
              ยืนยันการประเมิน ({state.checked.length}/{controls.length})
            </button>
          </fieldset>
        )}

        {state.stage === 2 && (
          <>
            <p className="mt-2 text-sm text-muted">
              {workTypeLabel} · มาตรการควบคุมครบ {controls.length} ข้อ
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() => dispatch({ type: "approve" })}
                className={btnPrimary}
              >
                อนุมัติ
              </button>
              <button
                type="button"
                onClick={() => dispatch({ type: "sendBack" })}
                className={btnSecondary}
              >
                ส่งกลับแก้ไข
              </button>
            </div>
          </>
        )}

        {state.stage === LAST_STEP && (
          <button
            type="button"
            onClick={() => dispatch({ type: "close" })}
            className={actionBtn}
          >
            งานเสร็จแล้ว ขอปิดใบอนุญาต
          </button>
        )}

        {isDone && (
          <>
            <p className="mt-1 text-sm text-muted">
              ใช้เวลาจำลอง {Math.floor(state.minutes / 60)} ชั่วโมง{" "}
              {state.minutes % 60} นาที ทุกขั้นตอนถูกบันทึกไว้ด้านล่าง
            </p>
            <button
              type="button"
              onClick={() => dispatch({ type: "reset" })}
              className={actionBtn}
            >
              เริ่มจำลองใหม่
            </button>
          </>
        )}
      </div>

      {/* Audit trail */}
      {state.log.length > 0 && (
        <div className="mt-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium">ประวัติการดำเนินการ</p>
            {!isDone && (
              <button
                type="button"
                onClick={() => dispatch({ type: "reset" })}
                className="text-sm text-muted underline-offset-4 hover:text-foreground hover:underline"
              >
                เริ่มใหม่
              </button>
            )}
          </div>
          <ul className="mt-3 flex max-h-32 flex-col gap-2.5 overflow-y-auto pr-1">
            {state.log.map((entry) => (
              <li key={entry.id} className="animate-fade-up flex gap-3 text-sm">
                <span
                  aria-hidden="true"
                  className={
                    "mt-1.5 size-2 shrink-0 rounded-full " + toneDot[entry.tone]
                  }
                />
                <div className="min-w-0">
                  <p>{entry.text}</p>
                  <p className="text-xs text-muted">
                    {entry.time} · {entry.actor}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
