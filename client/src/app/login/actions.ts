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

  // TODO: เชื่อมต่อ API ยืนยันตัวตนจริง (ตรวจรหัสผ่านฝั่งเซิร์ฟเวอร์ และตั้ง session/cookie)
  // ยังไม่มีการตรวจสอบผู้ใช้จริง จึงแสดงเป็นโหมดตัวอย่างเท่านั้น
  return { success: true, email };
}
