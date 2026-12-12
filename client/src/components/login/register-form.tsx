"use client";

import { useRouter } from "next/navigation";
import {
  startTransition,
  useActionState,
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { register, type RegisterState } from "@/app/register/actions";
import { toast } from "@/components/ui/toast";
import { inputClass, labelClass, submitClass } from "./auth-styles";
import { authStatus, type AuthStatus } from "./auth-status";
import { invalidClass, PasswordInput } from "./password-input";
import {
  MIN_PASSWORD_LENGTH,
  validateRegister,
  type RegisterValues,
} from "./register-validation";

const initialState: RegisterState = {};

const emptyValues: RegisterValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

type Field = keyof RegisterValues;

// Order the fields appear in, so a failed submit focuses the first bad one.
const FIELD_IDS: Record<Field, string> = {
  name: "register-name",
  email: "register-email",
  password: "register-password",
  confirmPassword: "register-confirm-password",
  terms: "register-terms",
};

type RegisterFormProps = {
  onStatus?: (status: AuthStatus) => void;
};

function FieldError({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="flex items-start gap-1.5 text-sm text-red-700">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="mt-0.5 size-4 shrink-0">
        <path d="M12 8v5M12 16h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z" />
      </svg>
      {children}
    </p>
  );
}

export function RegisterForm({ onStatus }: RegisterFormProps) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(register, initialState);
  const [values, setValues] = useState(emptyValues);
  // A field shows its error once left (blur) or after a submit attempt.
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);

  const errors = validateRegister(values);
  const shown = (field: Field) =>
    submitted || touched[field] ? errors[field] : undefined;

  useEffect(() => {
    onStatus?.(authStatus(state, isPending));
  }, [state, isPending, onStatus]);

  // Server answered: send a new account to log in, or show what went wrong.
  useEffect(() => {
    if (state.success) {
      toast.success(
        "สมัครสมาชิกสำเร็จ",
        "ตรวจอีเมลเพื่อยืนยันบัญชี แล้วเข้าสู่ระบบได้เลย",
      );
      router.push("/login");
    } else if (state.error) {
      toast.error("สมัครสมาชิกไม่สำเร็จ", state.error);
    }
  }, [state, router]);

  function update<K extends Field>(field: K, value: RegisterValues[K]) {
    setValues((prev) => ({ ...prev, [field]: value }));
    onStatus?.("idle");
  }

  function touch(field: Field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    const firstInvalid = (Object.keys(FIELD_IDS) as Field[]).find(
      (field) => errors[field],
    );
    if (firstInvalid) {
      document.getElementById(FIELD_IDS[firstInvalid])?.focus();
      onStatus?.("error");
      return;
    }

    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  const passwordLongEnough = values.password.length >= MIN_PASSWORD_LENGTH;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label htmlFor={FIELD_IDS.name} className={labelClass}>
          ชื่อ-นามสกุล
        </label>
        <input
          id={FIELD_IDS.name}
          name="name"
          type="text"
          autoComplete="name"
          placeholder="สมชาย ใจดี"
          value={values.name}
          onChange={(e) => update("name", e.target.value)}
          onBlur={() => touch("name")}
          aria-invalid={!!shown("name") || undefined}
          aria-describedby={shown("name") ? "register-name-error" : undefined}
          className={`${inputClass} ${shown("name") ? invalidClass : ""}`}
        />
        <FieldError id="register-name-error">{shown("name")}</FieldError>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={FIELD_IDS.email} className={labelClass}>
          อีเมล
        </label>
        <input
          id={FIELD_IDS.email}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="name@company.com"
          value={values.email}
          onChange={(e) => update("email", e.target.value)}
          onBlur={() => touch("email")}
          aria-invalid={!!shown("email") || undefined}
          aria-describedby={shown("email") ? "register-email-error" : undefined}
          className={`${inputClass} ${shown("email") ? invalidClass : ""}`}
        />
        <FieldError id="register-email-error">{shown("email")}</FieldError>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={FIELD_IDS.password} className={labelClass}>
          รหัสผ่าน
        </label>
        <PasswordInput
          id={FIELD_IDS.password}
          name="password"
          autoComplete="new-password"
          placeholder={`อย่างน้อย ${MIN_PASSWORD_LENGTH} ตัวอักษร`}
          value={values.password}
          onChange={(e) => update("password", e.target.value)}
          onBlur={() => touch("password")}
          invalid={!!shown("password")}
          aria-describedby="register-password-hint"
        />
        {shown("password") ? (
          <FieldError id="register-password-hint">{shown("password")}</FieldError>
        ) : (
          <p
            id="register-password-hint"
            className={`flex items-center gap-1.5 text-sm ${passwordLongEnough ? "text-primary" : "text-muted"}`}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0">
              <path d={passwordLongEnough ? "m5 12 5 5L20 7" : "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z"} />
            </svg>
            อย่างน้อย {MIN_PASSWORD_LENGTH} ตัวอักษร ({values.password.length}/{MIN_PASSWORD_LENGTH})
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={FIELD_IDS.confirmPassword} className={labelClass}>
          ยืนยันรหัสผ่าน
        </label>
        <PasswordInput
          id={FIELD_IDS.confirmPassword}
          name="confirmPassword"
          autoComplete="new-password"
          placeholder="พิมพ์รหัสผ่านอีกครั้ง"
          value={values.confirmPassword}
          onChange={(e) => update("confirmPassword", e.target.value)}
          onBlur={() => touch("confirmPassword")}
          invalid={!!shown("confirmPassword")}
          aria-describedby={
            shown("confirmPassword") ? "register-confirm-error" : undefined
          }
        />
        <FieldError id="register-confirm-error">
          {shown("confirmPassword")}
        </FieldError>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="flex items-start gap-2 text-sm text-muted">
          <input
            id={FIELD_IDS.terms}
            type="checkbox"
            name="terms"
            checked={values.terms}
            onChange={(e) => {
              update("terms", e.target.checked);
              touch("terms");
            }}
            aria-invalid={!!shown("terms") || undefined}
            aria-describedby={shown("terms") ? "register-terms-error" : undefined}
            className="mt-0.5 size-4 accent-primary"
          />
          <span className="leading-relaxed">
            ฉันยอมรับข้อกำหนดการใช้งานและนโยบายความเป็นส่วนตัว
          </span>
        </label>
        <FieldError id="register-terms-error">{shown("terms")}</FieldError>
      </div>

      <button type="submit" disabled={isPending} className={submitClass}>
        {isPending ? "กำลังสมัครสมาชิก..." : "สมัครสมาชิก"}
      </button>
    </form>
  );
}
