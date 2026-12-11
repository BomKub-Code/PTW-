"use client";

import { useActionState, useEffect } from "react";
import { register, type RegisterState } from "@/app/register/actions";
import {
  errorClass,
  inputClass,
  labelClass,
  submitClass,
  successClass,
} from "./auth-styles";
import { authStatus, type AuthStatus } from "./auth-status";

const initialState: RegisterState = {};

type RegisterFormProps = {
  onStatus?: (status: AuthStatus) => void;
};

export function RegisterForm({ onStatus }: RegisterFormProps) {
  const [state, formAction, isPending] = useActionState(register, initialState);

  useEffect(() => {
    onStatus?.(authStatus(state, isPending));
  }, [state, isPending, onStatus]);

  return (
    <form
      action={formAction}
      onInput={() => onStatus?.("idle")}
      // Fires when the browser's own validation blocks the submit
      onInvalid={() => onStatus?.("error")}
      className="flex flex-col gap-5"
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="register-name" className={labelClass}>
          ชื่อ-นามสกุล
        </label>
        <input
          id="register-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="สมชาย ใจดี"
          defaultValue={state.name}
          required
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="register-email" className={labelClass}>
          อีเมล
        </label>
        <input
          id="register-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="name@company.com"
          defaultValue={state.email}
          required
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="register-password" className={labelClass}>
          รหัสผ่าน
        </label>
        <input
          id="register-password"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="อย่างน้อย 8 ตัวอักษร"
          minLength={8}
          required
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="register-confirm-password" className={labelClass}>
          ยืนยันรหัสผ่าน
        </label>
        <input
          id="register-confirm-password"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          placeholder="พิมพ์รหัสผ่านอีกครั้ง"
          minLength={8}
          required
          className={inputClass}
        />
      </div>

      <label className="flex items-start gap-2 text-sm text-muted">
        <input
          type="checkbox"
          name="terms"
          required
          className="mt-0.5 size-4 accent-primary"
        />
        <span className="leading-relaxed">ฉันยอมรับข้อกำหนดการใช้งานและนโยบายความเป็นส่วนตัว</span>
      </label>

      {state.error && (
        <p role="alert" className={errorClass}>
          {state.error}
        </p>
      )}

      {state.success && (
        <p role="status" className={successClass}>
          สมัครสมาชิกสำเร็จ เราส่งลิงก์ยืนยันไปที่อีเมลของคุณแล้ว กดลิงก์นั้นเพื่อเริ่มใช้งาน
        </p>
      )}

      <button type="submit" disabled={isPending} className={submitClass}>
        {isPending ? "กำลังสมัครสมาชิก..." : "สมัครสมาชิก"}
      </button>
    </form>
  );
}
