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

export type RegisterDraft = {
  name: string;
  email: string;
  /** How many of the five requirements are met. */
  filled: number;
};

function readDraft(form: HTMLFormElement): RegisterDraft {
  const data = new FormData(form);
  const name = String(data.get("name") ?? "");
  const email = String(data.get("email") ?? "");
  const password = String(data.get("password") ?? "");
  const longEnough = password.length >= 8;
  const filled = [
    name.trim(),
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
    longEnough,
    longEnough && password === data.get("confirmPassword"),
    data.get("terms") === "on",
  ].filter(Boolean).length;
  return { name, email, filled };
}

type RegisterFormProps = {
  onStatus?: (status: AuthStatus) => void;
  onDraft?: (draft: RegisterDraft) => void;
};

export function RegisterForm({ onStatus, onDraft }: RegisterFormProps) {
  const [state, formAction, isPending] = useActionState(register, initialState);

  useEffect(() => {
    onStatus?.(authStatus(state, isPending));
  }, [state, isPending, onStatus]);

  return (
    <form
      action={formAction}
      // onInput, not onChange: React skips onChange after the form has been reset
      onInput={(event) => {
        onStatus?.("idle");
        onDraft?.(readDraft(event.currentTarget));
      }}
      // Fires when the browser's own validation blocks the submit
      onInvalid={() => onStatus?.("error")}
      // React resets the form after an action; read it once that has happened
      onReset={(event) => {
        const form = event.currentTarget;
        setTimeout(() => onDraft?.(readDraft(form)));
      }}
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
        <span>ฉันยอมรับข้อกำหนดการใช้งานและนโยบายความเป็นส่วนตัว</span>
      </label>

      {state.error && (
        <p role="alert" className={errorClass}>
          {state.error}
        </p>
      )}

      {state.success && (
        <p role="status" className={successClass}>
          สมัครสมาชิกสำเร็จ (โหมดตัวอย่าง ยังไม่ได้บันทึกข้อมูลจริง)
        </p>
      )}

      <button type="submit" disabled={isPending} className={submitClass}>
        {isPending ? "กำลังสมัครสมาชิก..." : "สมัครสมาชิก"}
      </button>
    </form>
  );
}
