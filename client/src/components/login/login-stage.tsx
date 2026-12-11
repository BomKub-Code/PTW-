"use client";

import Link from "next/link";
import { AuthShell, footerLinkClass } from "./auth-shell";
import { LoginForm } from "./login-form";
import { useAuthFeedback } from "./use-auth-feedback";

export function LoginStage() {
  const { onStatus, shakeClass } = useAuthFeedback();

  return (
    <AuthShell
      title="เข้าสู่ระบบ"
      subtitle="จัดการใบอนุญาตทำงานของคุณได้ในที่เดียว"
      footer={
        <>
          ยังไม่มีบัญชี?{" "}
          <Link href="/register" className={footerLinkClass}>
            สมัครสมาชิก
          </Link>
        </>
      }
    >
      <div className={shakeClass}>
        <LoginForm onStatus={onStatus} />
      </div>
    </AuthShell>
  );
}
