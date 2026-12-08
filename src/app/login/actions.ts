"use server";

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

  // TODO: เชื่อมต่อกับ API ยืนยันตัวตนจริง (ตรวจสอบรหัสผ่าน ตั้ง session/cookie)
  // ตอนนี้เป็นเพียงตัวอย่าง ยังไม่ได้ตรวจสอบข้อมูลผู้ใช้จริง
  return { success: true, email };
}
