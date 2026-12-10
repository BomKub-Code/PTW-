"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/app/login/actions";
import {
  errorClass,
  inputClass,
  labelClass,
  submitClass,
  successClass,
} from "./auth-styles";

const initialState: LoginState = {};

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(login, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="login-email" className={labelClass}>
          อีเมล
        </label>
        <input
          id="login-email"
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
        <label htmlFor="login-password" className={labelClass}>
          รหัสผ่าน
        </label>
        <input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          required
          className={inputClass}
        />
      </div>

      <label className="flex items-center gap-2 text-sm text-muted">
        <input type="checkbox" name="remember" className="size-4 accent-primary" />
        จดจำการเข้าสู่ระบบ
      </label>

      {state.error && (
        <p role="alert" className={errorClass}>
          {state.error}
        </p>
      )}

      {state.success && (
        <p role="status" className={successClass}>
          เข้าสู่ระบบสำเร็จ (โหมดตัวอย่าง ยังไม่ได้เชื่อมต่อระบบจริง)
        </p>
      )}

      <button type="submit" disabled={isPending} className={submitClass}>
        {isPending ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
      </button>
    </form>
  );
}
