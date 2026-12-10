"use client";

import Link from "next/link";
import { useState } from "react";
import { RegisterForm, type RegisterDraft } from "./register-form";
import { useAuthFeedback } from "./use-auth-feedback";

const emptyDraft: RegisterDraft = { name: "", email: "", filled: 0 };
const TOTAL_FIELDS = 5;
const barWidths = [2, 4, 1, 3];

// Live preview of an ID badge that fills in as the form is typed.
function Badge({ draft, issued }: { draft: RegisterDraft; issued: boolean }) {
  const name = draft.name.trim();
  // Thai leading vowels come before the consonant they belong to; skip them.
  const initial = Array.from(name.replace(/^[เแโใไ]/, ""))[0] ?? "?";
  // The form clears passwords after submit, so an issued badge stays complete.
  const filled = issued ? TOTAL_FIELDS : draft.filled;

  return (
    <div className="badge-hang flex flex-col items-center">
      <span aria-hidden="true" className="h-14 w-3.5 bg-accent lg:h-32" />
      <span aria-hidden="true" className="h-4 w-11 rounded-md bg-border" />
      <div className="relative -mt-1 w-72 max-w-full rounded-3xl bg-surface p-6 text-center text-foreground shadow-[0_30px_60px_rgba(0,0,0,0.35)]">
        <p className="text-sm font-medium text-accent">PTW · บัตรผู้ใช้งาน</p>
        <div className="mx-auto mt-4 flex size-24 items-center justify-center rounded-full bg-background text-4xl font-semibold text-primary">
          {initial}
        </div>
        <p className="mt-3 min-h-7 break-words text-xl font-medium">
          {name || "ชื่อของคุณ"}
        </p>
        <p className="mt-0.5 min-h-5 break-all text-sm text-muted">
          {draft.email || "name@company.com"}
        </p>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-border">
          <span
            className="block h-full bg-primary transition-[width] duration-500"
            style={{ width: `${(filled / TOTAL_FIELDS) * 100}%` }}
          />
        </div>
        <p className="mt-1.5 text-xs text-muted">
          กรอกแล้ว {filled}/{TOTAL_FIELDS}
        </p>
        <div aria-hidden="true" className="mt-3 flex h-8 justify-center gap-0.5">
          {Array.from({ length: 34 }, (_, i) => (
            <span
              key={i}
              className="bg-foreground"
              style={{ width: barWidths[(i * 7) % barWidths.length] }}
            />
          ))}
        </div>
        {issued && (
          <span className="badge-stamp absolute left-1/2 top-[86%] whitespace-nowrap rounded-xl border-4 border-accent bg-surface/90 px-5 py-1.5 text-2xl font-semibold text-accent">
            ออกบัตรแล้ว
          </span>
        )}
      </div>
    </div>
  );
}

export function RegisterStage() {
  const { status, onStatus, shakeClass } = useAuthFeedback();
  const [draft, setDraft] = useState(emptyDraft);

  return (
    <main className="flex flex-1 flex-col lg:flex-row">
      <div className="slide-fields flex flex-1 items-center justify-center overflow-hidden bg-surface px-4 py-10 sm:px-6 sm:py-12">
        <div className="w-full max-w-sm">
          <h1 className="text-3xl font-semibold tracking-tight">สมัครสมาชิก</h1>
          <p className="mb-6 mt-1.5 text-sm text-muted">
            สร้างบัญชีเพื่อเริ่มใช้งานระบบใบอนุญาตทำงาน
          </p>

          <div className={shakeClass}>
            <RegisterForm onStatus={onStatus} onDraft={setDraft} />
          </div>

          <p className="mt-6 text-center text-sm text-muted">
            มีบัญชีอยู่แล้ว?{" "}
            <Link
              href="/login"
              className="font-medium text-accent hover:underline"
            >
              เข้าสู่ระบบ
            </Link>
          </p>
        </div>
      </div>

      {/* Below the form on small screens, left of it on large ones */}
      <aside
        aria-hidden="true"
        className="flex flex-1 flex-col items-center overflow-hidden bg-foreground px-6 pb-10 lg:order-first"
      >
        <Badge draft={draft} issued={status === "success"} />
        <p className="mt-7 text-center text-sm text-border">
          พิมพ์ข้อมูลแล้วดูบัตรของคุณค่อยๆ สมบูรณ์
        </p>
      </aside>
    </main>
  );
}
