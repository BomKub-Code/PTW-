// State machine for the approval simulator. Demo only, nothing is saved.

import { stages, workTypes, type WorkTypeId } from "./simulator-data";
import type { StepStatus } from "./step-marker";

export type LogTone = "neutral" | "good" | "warn";

type LogEntry = {
  id: number;
  time: string;
  actor: string;
  text: string;
  tone: LogTone;
};

export type State = {
  stage: number;
  workType: WorkTypeId | null;
  checked: string[];
  returned: boolean;
  minutes: number; // simulated clock, minutes after 08:00
  log: LogEntry[];
};

export type Action =
  | { type: "selectWorkType"; id: WorkTypeId }
  | { type: "submit" }
  | { type: "toggleControl"; control: string }
  | { type: "confirmAssessment" }
  | { type: "approve" }
  | { type: "sendBack" }
  | { type: "close" }
  | { type: "reset" };

export const PERMIT_NUMBER = "PTW-DEMO-01";
export const LAST_STEP = stages.length - 2; // index of "ดำเนินงานและปิด"
export const DONE = stages.length - 1;

export const initialState: State = {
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

export function controlsFor(id: WorkTypeId | null): readonly string[] {
  return workTypes.find((w) => w.id === id)?.controls ?? [];
}

export function reducer(state: State, action: Action): State {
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

export function stepStatus(stage: number, index: number): StepStatus {
  if (index < stage) return "done";
  if (index === stage) return "current";
  return "pending";
}
