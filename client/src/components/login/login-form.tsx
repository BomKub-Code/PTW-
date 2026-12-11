"use client";

import { useActionState, useEffect } from "react";
import { login, type LoginState } from "@/app/login/actions";
import {
  errorClass,
  inputClass,
  labelClass,
  submitClass,
} from "./auth-styles";
import { authStatus, type AuthStatus } from "./auth-status";

const initialState: LoginState = {};

type LoginFormProps = {
  onStatus?: (status: AuthStatus) => void;
};

export function LoginForm({ onStatus }: LoginFormProps) {
  const [state, formAction, isPending] = useActionState(login, initialState);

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


      {state.error && (
        <p role="alert" className={errorClass}>
          {state.error}
        </p>
      )}


      <button type="submit" disabled={isPending} className={submitClass}>
        {isPending ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
      </button>
    </form>
  );
}
