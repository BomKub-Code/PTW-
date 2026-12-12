"use client";

import Link from "next/link";
import { useActionState } from "react";
import { requestDemo, type DemoRequestState } from "./contact-actions";
import { companySizes } from "./content";

const initialState: DemoRequestState = {};

const labelClass = "text-sm font-medium";
const fieldClass =
  "w-full rounded-xl border border-border bg-surface px-4 text-base text-foreground outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-muted/60 focus:border-primary focus:ring-3 focus:ring-primary/15 sm:text-[15px]";
const inputClass = fieldClass + " h-12";

type FieldProps = {
  id: string;
  label: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  defaultValue?: string;
};

function Field({ id, label, type = "text", ...rest }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={`demo-${id}`} className={labelClass}>
        {label}
      </label>
      <input
        id={`demo-${id}`}
        name={id}
        type={type}
        required
        className={inputClass}
        {...rest}
      />
    </div>
  );
}

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    requestDemo,
    initialState,
  );

  if (state.success) {
    return (
      <div
        role="status"
        className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-surface p-8 text-center"
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-6"
          >
            <path d="m5 12 5 5L20 7" />
          </svg>
        </span>
        <p className="text-lg font-medium">ได้รับคำขอของคุณแล้ว</p>
        <p className="text-sm text-muted">
          ทีมงานจะติดต่อกลับเพื่อนัดเดโมโดยเร็ว
        </p>
      </div>
    );
  }

  const values = state.values ?? {};

  return (
    <form action={formAction} className="flex flex-col gap-5">
      {/* Spam trap: hidden from people and screen readers, filled by bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="demo-website">Website</label>
        <input id="demo-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="name"
          label="ชื่อ-นามสกุล"
          autoComplete="name"
          placeholder="สมชาย ใจดี"
          defaultValue={values.name}
        />
        <Field
          id="company"
          label="บริษัท / หน่วยงาน"
          autoComplete="organization"
          placeholder="บริษัท ตัวอย่าง จำกัด"
          defaultValue={values.company}
        />
        <Field
          id="email"
          label="อีเมลที่ทำงาน"
          type="email"
          autoComplete="email"
          placeholder="name@company.com"
          defaultValue={values.email}
        />
        <Field
          id="phone"
          label="เบอร์โทร"
          type="tel"
          autoComplete="tel"
          placeholder="08x-xxx-xxxx"
          defaultValue={values.phone}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="demo-size" className={labelClass}>
          จำนวนพนักงานในพื้นที่ปฏิบัติงาน{" "}
          <span className="font-normal text-muted">(ไม่บังคับ)</span>
        </label>
        <select
          id="demo-size"
          name="size"
          defaultValue={values.size ?? ""}
          className={inputClass}
        >
          <option value="">เลือกขนาดองค์กร</option>
          {companySizes.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="demo-message" className={labelClass}>
          รายละเอียดเพิ่มเติม{" "}
          <span className="font-normal text-muted">(ไม่บังคับ)</span>
        </label>
        <textarea
          id="demo-message"
          name="message"
          rows={3}
          placeholder="เช่น ประเภทงานที่ต้องขออนุญาต หรือระบบที่ใช้อยู่ตอนนี้"
          defaultValue={values.message}
          className={fieldClass + " resize-y py-3"}
        />
      </div>

      {state.error && (
        <p
          role="alert"
          className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-700"
        >
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-[15px] font-medium text-button-foreground transition-opacity duration-200 hover:opacity-90 disabled:opacity-60"
      >
        {isPending ? "กำลังส่ง..." : "ขอเดโมฟรี"}
      </button>

      <p className="text-center text-xs leading-relaxed text-muted">
        เราใช้ข้อมูลนี้เพื่อติดต่อกลับเรื่องการสาธิตระบบเท่านั้น
        <br className="hidden sm:block" /> อ่านรายละเอียดใน{" "}
        <Link href="/privacy" className="font-medium text-primary underline">
          นโยบายความเป็นส่วนตัว
        </Link>
      </p>
    </form>
  );
}
