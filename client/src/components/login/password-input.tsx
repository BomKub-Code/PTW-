"use client";

import { useState, type ComponentProps } from "react";
import { inputClass } from "./auth-styles";

type PasswordInputProps = Omit<ComponentProps<"input">, "type" | "className"> & {
  invalid?: boolean;
};

/** Password field with a button that shows or hides what was typed. */
export function PasswordInput({ invalid, ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        {...props}
        type={visible ? "text" : "password"}
        aria-invalid={invalid || undefined}
        className={`${inputClass} pr-12 ${invalid ? invalidClass : ""}`}
      />
      <button
        type="button"
        onClick={() => setVisible(!visible)}
        aria-label={visible ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
        aria-pressed={visible}
        aria-controls={props.id}
        className="absolute inset-y-0 right-1 my-auto flex size-10 items-center justify-center rounded-lg text-muted transition-colors duration-200 hover:text-foreground"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5">
          {visible ? (
            <path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3 3.9M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2" />
          ) : (
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
          )}
        </svg>
      </button>
    </div>
  );
}

export const invalidClass =
  "border-red-500/70 focus:border-red-600 focus:ring-red-500/15";
