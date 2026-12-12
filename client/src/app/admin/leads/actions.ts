"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin, requireStaff } from "@/lib/auth";
import { isLeadStatus, leadStatusLabels } from "@/lib/leads-shared";
import { createClient } from "@/lib/supabase/server";

export type LeadActionState = { error?: string; ok?: boolean; at?: number };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function refresh(id: string) {
  revalidatePath("/admin/leads");
  revalidatePath(`/admin/leads/${id}`);
}

/** Saves status, assignee and demo time, and logs what changed in the timeline. */
export async function updateLead(
  id: string,
  _prev: LeadActionState,
  formData: FormData,
): Promise<LeadActionState> {
  const user = await requireStaff();
  if (!UUID.test(id)) return { error: "ไม่พบคำขอนี้" };

  const status = formData.get("status");
  if (!isLeadStatus(status)) return { error: "สถานะไม่ถูกต้อง" };

  const assignee = String(formData.get("assigned_to") ?? "");
  if (assignee && !UUID.test(assignee)) return { error: "ผู้ดูแลไม่ถูกต้อง" };

  // datetime-local has no zone; the team works in Bangkok time.
  const demoLocal = String(formData.get("demo_at") ?? "");
  const demoAt = demoLocal ? new Date(`${demoLocal}:00+07:00`) : null;
  if (demoAt && Number.isNaN(demoAt.getTime())) return { error: "วันนัดเดโมไม่ถูกต้อง" };

  const supabase = await createClient();
  const { data: before } = await supabase
    .from("demo_requests")
    .select("status, assigned_to, demo_at, assignee:profiles(full_name, email)")
    .eq("id", id)
    .maybeSingle();
  if (!before) return { error: "ไม่พบคำขอนี้" };

  const { error } = await supabase
    .from("demo_requests")
    .update({
      status,
      assigned_to: assignee || null,
      demo_at: demoAt?.toISOString() ?? null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);
  if (error) return { error: "บันทึกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง" };

  const events: string[] = [];
  if (before.status !== status) {
    events.push(`เปลี่ยนสถานะเป็น "${leadStatusLabels[status]}"`);
  }
  if ((before.assigned_to ?? "") !== assignee) {
    if (!assignee) {
      events.push("ยกเลิกผู้ดูแล");
    } else {
      const { data: who } = await supabase.from("profiles").select("full_name, email").eq("id", assignee).maybeSingle();
      events.push(`มอบหมายให้ ${who?.full_name || who?.email || "ผู้ดูแล"}`);
    }
  }
  const beforeDemo = before.demo_at ? new Date(before.demo_at).getTime() : null;
  if (beforeDemo !== (demoAt?.getTime() ?? null)) {
    events.push(demoAt ? "กำหนดวันนัดเดโม" : "ยกเลิกวันนัดเดโม");
  }
  if (events.length) {
    await supabase.from("demo_request_notes").insert(
      events.map((body) => ({ request_id: id, author_id: user.id, kind: "event", body })),
    );
  }

  refresh(id);
  return { ok: true, at: Date.now() };
}

export async function addLeadNote(
  id: string,
  _prev: LeadActionState,
  formData: FormData,
): Promise<LeadActionState> {
  const user = await requireStaff();
  if (!UUID.test(id)) return { error: "ไม่พบคำขอนี้" };

  const body = String(formData.get("body") ?? "").trim();
  if (!body) return { error: "กรุณาพิมพ์บันทึกก่อน" };
  if (body.length > 2000) return { error: "บันทึกยาวเกิน 2,000 ตัวอักษร" };

  const supabase = await createClient();
  const { error } = await supabase
    .from("demo_request_notes")
    .insert({ request_id: id, author_id: user.id, kind: "note", body });
  if (error) return { error: "เพิ่มบันทึกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง" };

  refresh(id);
  return { ok: true, at: Date.now() };
}

/** Permanently deletes a request and its notes, for PDPA erasure requests. */
export async function deleteLead(id: string): Promise<LeadActionState> {
  await requireAdmin();
  if (!UUID.test(id)) return { error: "ไม่พบคำขอนี้" };

  const supabase = await createClient();
  const { error, count } = await supabase
    .from("demo_requests")
    .delete({ count: "exact" })
    .eq("id", id);
  if (error || !count) return { error: "ลบไม่สำเร็จ กรุณาลองใหม่อีกครั้ง" };

  revalidatePath("/admin/leads");
  return { ok: true };
}
