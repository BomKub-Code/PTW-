"use server";

import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import { companySizes } from "./content";

export type DemoRequestState = {
  error?: string;
  success?: boolean;
  /** What was typed, so the form keeps it after an error. */
  values?: Record<string, string>;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+\-\s()]{9,20}$/;

export async function requestDemo(
  _prevState: DemoRequestState,
  formData: FormData,
): Promise<DemoRequestState> {
  const values = Object.fromEntries(
    ["name", "company", "email", "phone", "size", "message"].map((key) => [
      key,
      String(formData.get(key) ?? "").trim(),
    ]),
  );

  if (!values.name || !values.company || !values.email || !values.phone) {
    return { error: "กรุณากรอกชื่อ บริษัท อีเมล และเบอร์โทรให้ครบ", values };
  }
  if (!EMAIL_PATTERN.test(values.email)) {
    return { error: "รูปแบบอีเมลไม่ถูกต้อง", values };
  }
  if (!PHONE_PATTERN.test(values.phone)) {
    return { error: "รูปแบบเบอร์โทรไม่ถูกต้อง", values };
  }

  if (values.size && !companySizes.includes(values.size)) {
    return { error: "กรุณาเลือกขนาดองค์กรจากรายการ", values };
  }
  if (values.message.length > 2000) {
    return { error: "รายละเอียดเพิ่มเติมยาวเกิน 2,000 ตัวอักษร", values };
  }

  // Bots fill every field, including this one that people never see.
  if (String(formData.get("website") ?? "")) return { success: true };

  if (!isSupabaseConfigured) {
    return { error: "ระบบยังไม่ได้เชื่อมต่อฐานข้อมูล กรุณาติดต่อทางอีเมลหรือโทรศัพท์แทน", values };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("demo_requests").insert({
    name: values.name.slice(0, 200),
    company: values.company.slice(0, 200),
    email: values.email.slice(0, 320),
    phone: values.phone,
    company_size: values.size,
    message: values.message,
  });
  if (error) {
    return { error: "ส่งคำขอไม่สำเร็จ กรุณาลองใหม่อีกครั้ง", values };
  }

  // TODO: แจ้งเตือนทีมทางอีเมลเมื่อมีคำขอใหม่ (ทำพร้อมหน้าตั้งค่าเว็บไซต์)
  return { success: true };
}
