"use client";

import Link from "next/link";
import { AuthShell, footerLinkClass } from "./auth-shell";
import { RegisterForm } from "./register-form";
import { useAuthFeedback } from "./use-auth-feedback";

export function RegisterStage() {
  const { onStatus, shakeClass } = useAuthFeedback();

  return (
    <AuthShell
      title="สมัครสมาชิก"
      subtitle="สร้างบัญชีเพื่อเริ่มขอใบอนุญาตทำงาน"
      footer={
        <>
          มีบัญชีอยู่แล้ว?{" "}
          <Link href="/login" className={footerLinkClass}>
            เข้าสู่ระบบ
          </Link>
        </>
      }
    >
      <div className={shakeClass}>
        <RegisterForm onStatus={onStatus} />
      </div>
    </AuthShell>
  );
}
