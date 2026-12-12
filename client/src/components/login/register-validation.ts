// Client-side checks for the register form. The server action repeats them,
// so these only give faster, per-field feedback.

export type RegisterValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
};

export type RegisterErrors = Partial<Record<keyof RegisterValues, string>>;

export const MIN_PASSWORD_LENGTH = 8;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegister(v: RegisterValues): RegisterErrors {
  const errors: RegisterErrors = {};

  if (!v.name.trim()) errors.name = "กรุณากรอกชื่อ-นามสกุล";

  if (!v.email.trim()) errors.email = "กรุณากรอกอีเมล";
  else if (!EMAIL_PATTERN.test(v.email.trim())) errors.email = "รูปแบบอีเมลไม่ถูกต้อง เช่น name@company.com";

  if (!v.password) errors.password = "กรุณากรอกรหัสผ่าน";
  else if (v.password.length < MIN_PASSWORD_LENGTH)
    errors.password = `รหัสผ่านต้องมีอย่างน้อย ${MIN_PASSWORD_LENGTH} ตัวอักษร`;

  if (!v.confirmPassword) errors.confirmPassword = "กรุณายืนยันรหัสผ่าน";
  else if (v.confirmPassword !== v.password) errors.confirmPassword = "รหัสผ่านยืนยันไม่ตรงกัน";

  if (!v.terms) errors.terms = "กรุณายอมรับข้อกำหนดการใช้งาน";

  return errors;
}
