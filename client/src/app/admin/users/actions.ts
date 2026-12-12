"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin, type Role } from "@/lib/auth";
import { roleLabels } from "@/components/admin/nav-items";
import { createClient } from "@/lib/supabase/server";

export type UserActionState = { error?: string; ok?: string; at?: number };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ROLES: readonly Role[] = ["user", "editor", "admin"];
const isRole = (value: unknown): value is Role => ROLES.includes(value as Role);

/** Gives an existing account editor or admin access, found by its email. */
export async function grantRole(_prev: UserActionState, formData: FormData): Promise<UserActionState> {
  const me = await requireAdmin();

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const role = formData.get("role");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "รูปแบบอีเมลไม่ถูกต้อง" };
  if (role !== "editor" && role !== "admin") return { error: "สิทธิ์ไม่ถูกต้อง" };

  const supabase = await createClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("id, role")
    .eq("email", email)
    .maybeSingle();
  if (!profile) {
    return { error: "ไม่พบบัญชีที่ใช้อีเมลนี้ ให้ผู้ใช้สมัครสมาชิกที่หน้า /register ก่อน" };
  }
  if (profile.id === me.id) return { error: "เปลี่ยนสิทธิ์ของตัวเองไม่ได้" };
  if (profile.role === role) return { error: `บัญชีนี้เป็น${roleLabels[role]}อยู่แล้ว` };

  const { error } = await supabase.rpc("set_user_role", { p_user_id: profile.id, p_role: role });
  if (error) return { error: "ให้สิทธิ์ไม่สำเร็จ กรุณาลองใหม่อีกครั้ง" };

  revalidatePath("/admin/users");
  return { ok: `ให้สิทธิ์${roleLabels[role]}กับ ${email} แล้ว`, at: Date.now() };
}

/** Changes the role of someone already in the staff list; "user" removes their access. */
export async function changeRole(userId: string, role: string): Promise<UserActionState> {
  const me = await requireAdmin();
  if (!UUID.test(userId) || !isRole(role)) return { error: "ข้อมูลไม่ถูกต้อง" };
  if (userId === me.id) return { error: "เปลี่ยนสิทธิ์ของตัวเองไม่ได้" };

  const supabase = await createClient();
  const { error } = await supabase.rpc("set_user_role", { p_user_id: userId, p_role: role });
  if (error) return { error: "เปลี่ยนสิทธิ์ไม่สำเร็จ กรุณาลองใหม่อีกครั้ง" };

  revalidatePath("/admin/users");
  return {
    ok: role === "user" ? "ถอนสิทธิ์เข้าหลังบ้านแล้ว" : `เปลี่ยนเป็น${roleLabels[role]}แล้ว`,
    at: Date.now(),
  };
}
