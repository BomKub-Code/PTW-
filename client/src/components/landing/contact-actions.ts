"use server";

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

  // TODO: ส่งคำขอไปยังช่องทางจริง (อีเมลทีมขาย, LINE Notify/Messaging API, CRM หรือฐานข้อมูล)
  // ตอนนี้ยังไม่ได้บันทึกหรือส่งข้อมูลไปที่ใด
  return { success: true };
}
