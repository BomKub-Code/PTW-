"use server";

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

  // TODO: เชื่อมต่อ API สมัครสมาชิกจริง (ตรวจอีเมลซ้ำ แฮชรหัสผ่านฝั่งเซิร์ฟเวอร์ และบันทึกผู้ใช้)
  // ยังไม่มีการบันทึกข้อมูลจริง จึงแสดงเป็นโหมดตัวอย่างเท่านั้น
  return { success: true, name, email };
}
