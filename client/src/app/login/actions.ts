"use server";

import { redirect } from "next/navigation";
import { homeFor, type Role } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export type LoginState = {
  error?: string;
  email?: string;
  success?: boolean;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function login(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "กรุณากรอกอีเมลและรหัสผ่าน", email };
  }

  if (!EMAIL_PATTERN.test(email)) {
    return { error: "รูปแบบอีเมลไม่ถูกต้อง", email };
  }

  if (!isSupabaseConfigured) {
    return { error: "ระบบยังไม่ได้เชื่อมต่อฐานข้อมูล (ตั้งค่า Supabase ก่อน)", email };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    if (error.code === "email_not_confirmed") {
      return { error: "กรุณายืนยันอีเมลก่อน โดยกดลิงก์ในอีเมลที่เราส่งให้", email };
    }
    if (error.code === "invalid_credentials") {
      return { error: "อีเมลหรือรหัสผ่านไม่ถูกต้อง", email };
    }
    return { error: "เข้าสู่ระบบไม่สำเร็จ กรุณาลองใหม่อีกครั้ง", email };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", data.user.id)
    .single();

  redirect(homeFor((profile?.role as Role | undefined) ?? "user"));
}
