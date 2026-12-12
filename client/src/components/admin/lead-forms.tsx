"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import {
  addLeadNote,
  deleteLead,
  updateLead,
  type LeadActionState,
} from "@/app/admin/leads/actions";
import { toast } from "@/components/ui/toast";
import { LEAD_STATUSES, leadStatusLabels, type LeadStatus } from "@/lib/leads-shared";

const field =
  "h-11 w-full rounded-[10px] border border-border bg-surface px-3 text-sm text-foreground outline-none focus:border-primary focus:ring-3 focus:ring-primary/15";
const primaryBtn =
  "inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity duration-200 hover:opacity-90 disabled:opacity-60";
const secondaryBtn =
  "inline-flex h-11 items-center justify-center rounded-full border border-border bg-surface px-[18px] text-sm text-foreground transition-colors duration-200 hover:border-primary disabled:opacity-60";

/** Toasts each new result of a server action. */
function useResultToast(state: LeadActionState, success: string) {
  const shown = useRef<LeadActionState | null>(null);
  useEffect(() => {
    if (state === shown.current) return;
    shown.current = state;
    if (state.error) toast.error(state.error);
    else if (state.ok) toast.success(success);
  }, [state, success]);
}

type FollowUpProps = {
  id: string;
  status: LeadStatus;
  assignedTo: string | null;
  /** Bangkok local time as yyyy-mm-ddThh:mm, or "". */
  demoAt: string;
  staff: { id: string; label: string }[];
};

export function LeadFollowUpForm({ id, status, assignedTo, demoAt, staff }: FollowUpProps) {
  const [state, action, pending] = useActionState(updateLead.bind(null, id), {});
  useResultToast(state, "บันทึกการติดตามแล้ว");

  return (
    <form action={action} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="lead-status" className="text-sm">สถานะ</label>
        <select id="lead-status" name="status" defaultValue={status} className={field}>
          {LEAD_STATUSES.map((s) => (
            <option key={s} value={s}>{leadStatusLabels[s]}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="lead-assignee" className="text-sm">ผู้ดูแล</label>
        <select id="lead-assignee" name="assigned_to" defaultValue={assignedTo ?? ""} className={field}>
          <option value="">ยังไม่มีผู้ดูแล</option>
          {staff.map((s) => (
            <option key={s.id} value={s.id}>{s.label}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="lead-demo" className="text-sm">นัดเดโม <span className="text-muted">(เวลาไทย)</span></label>
        <input id="lead-demo" name="demo_at" type="datetime-local" defaultValue={demoAt} className={field} />
      </div>
      <button type="submit" disabled={pending} className={primaryBtn}>
        {pending ? "กำลังบันทึก..." : "บันทึก"}
      </button>
    </form>
  );
}

export function LeadNoteForm({ id }: { id: string }) {
  const [state, action, pending] = useActionState(addLeadNote.bind(null, id), {});
  useResultToast(state, "เพิ่มบันทึกแล้ว");

  return (
    // The form resets after a successful action, clearing the textarea.
    <form action={action} className="flex flex-col gap-2.5">
      <label htmlFor="lead-note" className="sr-only">เพิ่มบันทึก</label>
      <textarea
        id="lead-note"
        name="body"
        rows={3}
        maxLength={2000}
        required
        placeholder="จดบันทึก เช่น โทรแล้ว ลูกค้าสะดวกนัดวันอังคารช่วงบ่าย"
        className="w-full resize-y rounded-[10px] border border-border bg-surface px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-3 focus:ring-primary/15"
      />
      <button type="submit" disabled={pending} className={`${primaryBtn} self-end`}>
        {pending ? "กำลังเพิ่ม..." : "เพิ่มบันทึก"}
      </button>
    </form>
  );
}

export function DeleteLeadButton({ id }: { id: string }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();

  function remove() {
    startTransition(async () => {
      const result = await deleteLead(id);
      if (result.error) {
        toast.error(result.error);
        return;
      }
      toast.success("ลบข้อมูลผู้ติดต่อแล้ว");
      router.push("/admin/leads");
    });
  }

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="flex h-11 items-center justify-center gap-2 rounded-full border border-[#e8b4ae] bg-surface text-sm text-[#a33a2e] transition-colors duration-200 hover:bg-[#fbeceb]"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-[18px]">
          <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
        </svg>
        ลบข้อมูลผู้ติดต่อนี้
      </button>
    );
  }

  return (
    <div role="alert" className="flex flex-col gap-2.5 rounded-xl border border-[#e8b4ae] bg-[#fbeceb] p-3.5">
      <p className="text-sm leading-relaxed text-[#7d2419]">
        ลบชื่อ อีเมล เบอร์โทร ข้อความ และบันทึกทั้งหมดของคำขอนี้ถาวร กู้คืนไม่ได้
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setConfirming(false)} disabled={pending} className={secondaryBtn}>
          ยกเลิก
        </button>
        <button
          type="button"
          onClick={remove}
          disabled={pending}
          className="inline-flex h-11 items-center justify-center rounded-full bg-[#a33a2e] px-[18px] text-sm font-medium text-white transition-opacity duration-200 hover:opacity-90 disabled:opacity-60"
        >
          {pending ? "กำลังลบ..." : "ยืนยันการลบ"}
        </button>
      </div>
    </div>
  );
}
