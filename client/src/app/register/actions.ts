"use server";

import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import { siteUrl } from "@/app/site";

export type RegisterState = {
  error?: string;
  name?: string;
  email?: string;
  success?: boolean;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

export async function register(
  _prevState: RegisterState,
  formData: FormData,
): Promise<RegisterState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");
  const acceptedTerms = formData.get("terms") === "on";

  if (!name || !email || !password || !confirmPassword) {
    return { error: "กรุณากรอกข้อมูลให้ครบทุกช่อง", name, email };
  }

  if (!EMAIL_PATTERN.test(email)) {
    return { error: "รูปแบบอีเมลไม่ถูกต้อง", name, email };
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    return {
      error: `รหัสผ่านต้องมีอย่างน้อย ${MIN_PASSWORD_LENGTH} ตัวอักษร`,
      name,
      email,
    };
  }

  if (password !== confirmPassword) {
    return { error: "รหัสผ่านยืนยันไม่ตรงกัน", name, email };
  }

  if (!acceptedTerms) {
    return { error: "กรุณายอมรับข้อกำหนดการใช้งาน", name, email };
  }

  if (!isSupabaseConfigured) {
    return { error: "ระบบยังไม่ได้เชื่อมต่อฐานข้อมูล (ตั้งค่า Supabase ก่อน)", name, email };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: name },
      emailRedirectTo: new URL("/auth/confirm", siteUrl).href,
    },
  });

  if (error) {
    if (error.code === "user_already_exists") {
      return { error: "อีเมลนี้มีบัญชีอยู่แล้ว ลองเข้าสู่ระบบแทน", name, email };
    }
    if (error.code === "weak_password") {
      return { error: "รหัสผ่านคาดเดาง่ายเกินไป ลองใช้รหัสที่ยาวขึ้นหรือผสมตัวเลข", name, email };
    }
    return { error: "สมัครสมาชิกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง", name, email };
  }

  // Email confirmation off: signed in already.
  if (data.session) redirect("/");

  // Email confirmation on: no session until the link in the email is clicked.
  return { success: true, name, email };
}
