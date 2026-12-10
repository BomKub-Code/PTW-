"use client";

import { useReducer, type ReactNode } from "react";
import { stages, workTypes, type WorkTypeId } from "./simulator-data";
import { StepMarker, type StepStatus } from "./step-marker";
import { btnPrimary, btnSecondary } from "./styles";

type State = {
  stage: number;
  workType: WorkTypeId | null;
  checked: string[];
  returned: boolean;
  minutes: number; // simulated clock, minutes after 08:00
};

type Action =
  | { type: "selectWorkType"; id: WorkTypeId }
  | { type: "submit" }
  | { type: "toggleControl"; control: string }
  | { type: "confirmAssessment" }
  | { type: "approve" }
  | { type: "sendBack" }
  | { type: "close" }
  | { type: "reset" };

const PERMIT_NUMBER = "PTW-DEMO-01";
const LAST_STEP = stages.length - 2; // index of "ดำเนินงานและปิด"
const DONE = stages.length - 1;

const initialState: State = {
  stage: 0,
  workType: null,
  checked: [],
  returned: false,
  minutes: 0,
};

function advance(state: State, next: Partial<State>, elapsed: number): State {
  return { ...state, ...next, minutes: state.minutes + elapsed };
}

function controlsFor(id: WorkTypeId | null): readonly string[] {
  return workTypes.find((w) => w.id === id)?.controls ?? [];
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "selectWorkType":
      return state.stage === 0 ? { ...state, workType: action.id } : state;

    case "submit": {
      if (state.stage !== 0 || !state.workType) return state;
      return advance(state, { stage: 1 }, 5);
    }

    case "toggleControl": {
      if (state.stage !== 1) return state;
      const checked = state.checked.includes(action.control)
        ? state.checked.filter((c) => c !== action.control)
        : [...state.checked, action.control];
      return { ...state, checked };
    }

    case "confirmAssessment": {
      if (
        state.stage !== 1 ||
        state.checked.length < controlsFor(state.workType).length
      ) {
        return state;
      }
      return advance(state, { stage: 2, returned: false }, 20);
    }

    case "approve":
      if (state.stage !== 2) return state;
      return advance(state, { stage: 3 }, 15);

    case "sendBack":
      if (state.stage !== 2) return state;
      return advance(state, { stage: 1, checked: [], returned: true }, 10);

    case "close":
      if (state.stage !== LAST_STEP) return state;
      return advance(state, { stage: DONE }, 240);

    case "reset":
      return initialState;
  }
}

function stepStatus(stage: number, index: number): StepStatus {
  if (index < stage) return "done";
  if (index === stage) return "current";
  return "pending";
}

const disabledFx = "disabled:cursor-not-allowed disabled:opacity-50";

export function ApprovalSimulator() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const current = stages[state.stage];
  const controls = controlsFor(state.workType);
  const workTypeLabel = workTypes.find((w) => w.id === state.workType)?.label;
  const isDone = state.stage === DONE;
  const status = state.returned && state.stage === 1 ? "ส่งกลับแก้ไข" : current.status;

  // Every stage panel is rendered into the same grid cell and only the active
  // one is shown, so the card always keeps the height of its tallest stage.
  const panel = (stage: number, children: ReactNode) => {
    const active = state.stage === stage;
    const info = stages[stage];
    const sentBack = stage === 1 && state.returned;
    return (
      <div
        key={stage}
        inert={!active}
        aria-hidden={!active}
        className={
          "flex flex-col [grid-area:1/1] " +
          (active ? "animate-fade-up" : "invisible")
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <h3 className="text-xl font-semibold tracking-tight">
            {stage === DONE ? "ปิดใบอนุญาตเรียบร้อย" : info.step}
          </h3>
          <span className="rounded-full border border-border px-3 py-1 text-xs">
            {stage === DONE ? (
              "ครบทุกบทบาท"
            ) : (
              <>
                คุณคือ <span className="font-medium text-primary">{info.role}</span>
              </>
            )}
          </span>
        </div>
        {/* Both texts share one cell so a send-back never changes the height */}
        <p className="mt-1.5 grid text-sm">
          <span className={"text-muted [grid-area:1/1] " + (sentBack ? "invisible" : "")}>
            {stage === DONE ? "ทุกบทบาททำงานครบ ใบอนุญาตถูกปิดเรียบร้อย" : info.instruction}
          </span>
          {stage === 1 && (
            <span className={"text-accent [grid-area:1/1] " + (sentBack ? "" : "invisible")}>
              ถูกส่งกลับ ตรวจสอบมาตรการอีกครั้งก่อนส่งต่อ
            </span>
          )}
        </p>
        <div className="mt-4 flex flex-1 flex-col">{children}</div>
      </div>
    );
  };

  // Work type plus one stage-specific fact, shown from the approval step on.
  const summary = (label: string, value: string) => (
    <dl className="grid grid-cols-2 gap-2 text-sm">
      <div className="rounded-xl bg-background px-3 py-2.5">
        <dt className="text-muted">ประเภทงาน</dt>
        <dd className="mt-0.5 font-medium">{workTypeLabel ?? "-"}</dd>
      </div>
      <div className="rounded-xl bg-background px-3 py-2.5">
        <dt className="text-muted">{label}</dt>
        <dd className="mt-0.5 font-medium">{value}</dd>
      </div>
    </dl>
  );

  // Primary action pinned to the bottom of each panel.
  const footer = "mt-auto flex flex-wrap gap-2 pt-4";

  return (
    <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr] lg:gap-5">
      {/* Action panel: what the current role can do */}
      <div className="flex flex-col rounded-3xl border border-border bg-surface p-5 sm:p-6">
        <div className="grid flex-1">
          {panel(
            0,
            <fieldset className="flex flex-1 flex-col">
              <legend className="text-sm font-medium">ประเภทงาน</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {workTypes.map((w) => {
                  const selected = state.workType === w.id;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => dispatch({ type: "selectWorkType", id: w.id })}
                      className={
                        "min-h-10 rounded-xl border px-3 py-2 text-left text-sm transition-colors duration-200 " +
                        (selected
                          ? "border-primary bg-primary/10 font-medium text-primary"
                          : "border-border hover:border-primary/60")
                      }
                    >
                      {w.label}
                    </button>
                  );
                })}
              </div>
              <div className={footer}>
                <button
                  type="button"
                  disabled={!state.workType}
                  onClick={() => dispatch({ type: "submit" })}
                  className={btnPrimary + " " + disabledFx}
                >
                  ยื่นคำขอ
                </button>
              </div>
            </fieldset>,
          )}

          {panel(
            1,
            <fieldset className="flex flex-1 flex-col">
              <legend className="text-sm font-medium">
                มาตรการควบคุม: {workTypeLabel ?? "-"}
              </legend>
              <div className="mt-2 flex flex-col gap-2">
                {/* Placeholder rows keep the height before a work type is chosen */}
                {(controls.length ? controls : ["", "", ""]).map((control, i) => (
                  <label
                    key={control || i}
                    className="flex min-h-10 items-center gap-3 rounded-xl border border-border px-3 py-2 text-sm transition-colors duration-200 has-[:checked]:border-primary has-[:checked]:bg-primary/5"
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
              <div className={footer}>
                <button
                  type="button"
                  disabled={state.checked.length < controls.length}
                  onClick={() => dispatch({ type: "confirmAssessment" })}
                  className={btnPrimary + " " + disabledFx}
                >
                  ยืนยันการประเมิน ({state.checked.length}/{controls.length})
                </button>
              </div>
            </fieldset>,
          )}

          {panel(
            2,
            <>
              {summary("มาตรการควบคุม", `ครบ ${controls.length} ข้อ`)}
              <div className={footer}>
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
            </>,
          )}

          {panel(
            LAST_STEP,
            <>
              {summary("สถานะ", "อนุมัติแล้ว เริ่มงานได้")}
              <div className={footer}>
                <button
                  type="button"
                  onClick={() => dispatch({ type: "close" })}
                  className={btnPrimary}
                >
                  งานเสร็จแล้ว ขอปิดใบอนุญาต
                </button>
              </div>
            </>,
          )}

          {panel(
            DONE,
            <>
              {summary(
                "ใช้เวลาจำลอง",
                `${Math.floor(state.minutes / 60)} ชม. ${state.minutes % 60} นาที`,
              )}
              <div className={footer}>
                <button
                  type="button"
                  onClick={() => dispatch({ type: "reset" })}
                  className={btnPrimary}
                >
                  เริ่มจำลองใหม่
                </button>
              </div>
            </>,
          )}
        </div>
      </div>

      {/* Live permit: status and approval steps */}
      <div className="flex flex-col rounded-3xl border border-border bg-surface p-5 sm:p-6">
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-muted">ใบอนุญาตทำงาน</p>
            <p className="mt-0.5 text-xl font-semibold">{PERMIT_NUMBER}</p>
          </div>
          <span
            role="status"
            className={
              "shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-300 " +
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

        <ol className="mb-4 mt-4 flex flex-col gap-2.5">
          {stages.slice(0, DONE).map((s, index) => (
            <li key={s.step} className="flex items-center gap-3">
              <StepMarker status={stepStatus(state.stage, index)} index={index} />
              <span className="flex-1 text-[15px]">{s.step}</span>
              <span className="text-sm text-muted">{s.role}</span>
            </li>
          ))}
        </ol>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
          <p className="text-sm text-muted">จำลองเท่านั้น ไม่มีการบันทึกข้อมูลจริง</p>
          <button
            type="button"
            onClick={() => dispatch({ type: "reset" })}
            className={
              "shrink-0 text-sm text-muted underline-offset-4 hover:text-foreground hover:underline " +
              (state.stage > 0 && !isDone ? "" : "invisible")
            }
          >
            เริ่มใหม่
          </button>
        </div>
      </div>
    </div>
  );
}
