"use client";

import { useReducer, type ReactNode } from "react";
import { stages, workTypes, type WorkTypeId } from "./simulator-data";
import { StepMarker, type StepStatus } from "./step-marker";
import { btnPrimary, btnSecondary } from "./styles";

type LogTone = "neutral" | "good" | "warn";

type LogEntry = {
  id: number;
  time: string;
  actor: string;
  text: string;
  tone: LogTone;
};

type State = {
  stage: number;
  workType: WorkTypeId | null;
  checked: string[];
  returned: boolean;
  minutes: number; // simulated clock, minutes after 08:00
  log: LogEntry[];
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
  log: [],
};

function formatTime(minutes: number) {
  const total = 8 * 60 + minutes;
  const h = Math.floor(total / 60) % 24;
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function advance(
  state: State,
  next: Partial<State>,
  elapsed: number,
  entry: Omit<LogEntry, "id" | "time">,
): State {
  const minutes = state.minutes + elapsed;
  return {
    ...state,
    ...next,
    minutes,
    log: [
      { ...entry, id: state.log.length, time: formatTime(minutes) },
      ...state.log,
    ],
  };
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
      const label = workTypes.find((w) => w.id === state.workType)?.label;
      return advance(state, { stage: 1 }, 5, {
        actor: stages[0].role,
        text: `ยื่นคำขอ${label}`,
        tone: "neutral",
      });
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
      return advance(state, { stage: 2, returned: false }, 20, {
        actor: stages[1].role,
        text: "ยืนยันมาตรการควบคุมความเสี่ยงครบทุกข้อ",
        tone: "good",
      });
    }

    case "approve":
      if (state.stage !== 2) return state;
      return advance(state, { stage: 3 }, 15, {
        actor: stages[2].role,
        text: "อนุมัติใบอนุญาต เริ่มงานได้",
        tone: "good",
      });

    case "sendBack":
      if (state.stage !== 2) return state;
      return advance(state, { stage: 1, checked: [], returned: true }, 10, {
        actor: stages[2].role,
        text: "ส่งกลับให้ประเมินความเสี่ยงใหม่",
        tone: "warn",
      });

    case "close":
      if (state.stage !== LAST_STEP) return state;
      return advance(state, { stage: DONE }, 240, {
        actor: stages[LAST_STEP].role,
        text: "ตรวจพื้นที่และปิดใบอนุญาตเรียบร้อย",
        tone: "good",
      });

    case "reset":
      return initialState;
  }
}

function stepStatus(stage: number, index: number): StepStatus {
  if (index < stage) return "done";
  if (index === stage) return "current";
  return "pending";
}

const toneDot: Record<LogTone, string> = {
  neutral: "bg-muted",
  good: "bg-primary",
  warn: "bg-accent",
};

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
        <h3 className="text-2xl font-semibold tracking-tight">
          {stage === DONE ? "ปิดใบอนุญาตเรียบร้อย" : info.step}
        </h3>
        <p className="mt-2 text-muted">
          {stage === DONE
            ? `ใช้เวลาจำลองทั้งหมด ${Math.floor(state.minutes / 60)} ชั่วโมง ${state.minutes % 60} นาที ทุกขั้นตอนถูกบันทึกไว้ในประวัติด้านขวา`
            : info.instruction}
        </p>
        <div className="mt-6 flex flex-1 flex-col">{children}</div>
      </div>
    );
  };

  // Primary action pinned to the bottom of each panel.
  const footer = "mt-auto flex flex-col gap-3 pt-6 sm:flex-row";

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      {/* Action panel: what the current role can do */}
      <div className="flex flex-col rounded-3xl border border-border bg-surface p-7 sm:p-8">
        <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <p className="text-sm text-muted">
            {isDone ? "จำลองครบทุกขั้นตอนแล้ว" : `ขั้นที่ ${state.stage + 1} จาก ${DONE}`}
          </p>
          <span className="rounded-full border border-border px-3 py-1 text-sm">
            {isDone ? (
              "ครบทุกบทบาท"
            ) : (
              <>
                คุณกำลังเล่นเป็น{" "}
                <span className="font-medium text-primary">{current.role}</span>
              </>
            )}
          </span>
        </div>

        <div className="mt-5 grid flex-1">
          {panel(
            0,
            <fieldset className="flex flex-1 flex-col">
              <legend className="text-sm font-medium">ประเภทงาน</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {workTypes.map((w) => {
                  const selected = state.workType === w.id;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => dispatch({ type: "selectWorkType", id: w.id })}
                      className={
                        "min-h-11 rounded-xl border px-4 py-2.5 text-left text-sm transition-colors duration-200 " +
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
              <div className="mt-3 flex flex-col gap-2">
                {/* Placeholder rows keep the height before a work type is chosen */}
                {(controls.length ? controls : ["", "", ""]).map((control, i) => (
                  <label
                    key={control || i}
                    className="flex min-h-11 items-center gap-3 rounded-xl border border-border px-4 py-2.5 text-sm transition-colors duration-200 has-[:checked]:border-primary has-[:checked]:bg-primary/5"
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
              {/* Space is always reserved so the notice never shifts the layout */}
              <p
                className={
                  "mt-3 rounded-xl bg-accent/15 px-4 py-2.5 text-sm text-accent " +
                  (state.returned ? "" : "invisible")
                }
              >
                ผู้อนุมัติส่งกลับมาให้ประเมินใหม่ ตรวจสอบมาตรการอีกครั้ง
              </p>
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
              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl bg-background px-4 py-3">
                  <dt className="text-muted">ประเภทงาน</dt>
                  <dd className="mt-1 font-medium">{workTypeLabel ?? "-"}</dd>
                </div>
                <div className="rounded-xl bg-background px-4 py-3">
                  <dt className="text-muted">มาตรการควบคุม</dt>
                  <dd className="mt-1 font-medium">ครบ {controls.length} ข้อ</dd>
                </div>
              </dl>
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
              <div className="rounded-xl bg-background px-4 py-3 text-sm">
                <p className="text-muted">กำลังดำเนินงาน</p>
                <p className="mt-1 font-medium">{workTypeLabel ?? "-"}</p>
              </div>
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
            <div className={footer}>
              <button
                type="button"
                onClick={() => dispatch({ type: "reset" })}
                className={btnPrimary}
              >
                เริ่มจำลองใหม่
              </button>
            </div>,
          )}
        </div>
      </div>

      {/* Live permit: status, steps and audit trail */}
      <div className="flex flex-col rounded-3xl border border-border bg-surface p-7 sm:p-8">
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

        <ol className="mt-6 flex flex-col gap-2.5">
          {stages.slice(0, DONE).map((s, index) => (
            <li key={s.step} className="flex items-center gap-3">
              <StepMarker status={stepStatus(state.stage, index)} index={index} />
              <span className="flex-1 text-[15px]">{s.step}</span>
              <span className="text-sm text-muted">{s.role}</span>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex flex-1 flex-col border-t border-border pt-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium">ประวัติการดำเนินการ</p>
            <button
              type="button"
              onClick={() => dispatch({ type: "reset" })}
              className={
                "text-sm text-muted underline-offset-4 hover:text-foreground hover:underline " +
                (state.log.length > 0 && !isDone ? "" : "invisible")
              }
            >
              เริ่มใหม่
            </button>
          </div>
          {/* Fixed-height list: new entries scroll instead of growing the card */}
          <div className="mt-3 h-48 overflow-y-auto pr-1 lg:h-auto lg:min-h-48 lg:flex-1 lg:basis-0">
            {state.log.length === 0 ? (
              <p className="text-sm text-muted">ยังไม่มีรายการ เริ่มจากยื่นคำขอทางซ้าย</p>
            ) : (
              <ul className="flex flex-col gap-3">
                {state.log.map((entry) => (
                  <li key={entry.id} className="animate-fade-up flex gap-3 text-sm">
                    <span
                      aria-hidden="true"
                      className={"mt-1.5 size-2 shrink-0 rounded-full " + toneDot[entry.tone]}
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
