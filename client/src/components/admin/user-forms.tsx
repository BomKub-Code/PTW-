"use client";

import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import { changeRole, grantRole, type UserActionState } from "@/app/admin/users/actions";
import { toast } from "@/components/ui/toast";
import type { Role } from "@/lib/auth";
import { roleLabels } from "./nav-items";

const field =
  "h-11 w-full rounded-[10px] border border-border bg-surface px-3 text-sm text-foreground outline-none focus:border-primary focus:ring-3 focus:ring-primary/15 disabled:opacity-60";
const primaryBtn =
  "inline-flex h-11 items-center justify-center rounded-full bg-primary px-[22px] text-sm font-medium text-primary-foreground transition-opacity duration-200 hover:opacity-90 disabled:opacity-60";

function showResult(result: UserActionState) {
  if (result.error) toast.error(result.error);
  else if (result.ok) toast.success(result.ok);
}

export function GrantRoleForm() {
  const [state, action, pending] = useActionState(grantRole, {});
  const shown = useRef(state);
  useEffect(() => {
    if (state === shown.current) return;
    shown.current = state;
    showResult(state);
  }, [state]);

  return (
    // The form resets after the action, clearing the email for the next one.
    <form action={action} className="flex flex-wrap items-end gap-2.5">
      <div className="flex flex-[1_1_280px] flex-col gap-1.5">
        <label htmlFor="grant-email" className="text-sm">อีเมลผู้ใช้</label>
        <input
          id="grant-email"
          name="email"
          type="email"
          required
          autoComplete="off"
          placeholder="name@company.com"
          className={field}
        />
      </div>
      <div className="flex flex-[0_1_220px] flex-col gap-1.5">
        <label htmlFor="grant-role" className="text-sm">สิทธิ์</label>
        <select id="grant-role" name="role" defaultValue="editor" className={field}>
          <option value="editor">{roleLabels.editor}</option>
          <option value="admin">{roleLabels.admin}</option>
        </select>
      </div>
      <button type="submit" disabled={pending} className={primaryBtn}>
        {pending ? "กำลังให้สิทธิ์..." : "ให้สิทธิ์"}
      </button>
    </form>
  );
}

const choices: { value: Role; label: string }[] = [
  { value: "admin", label: roleLabels.admin },
  { value: "editor", label: roleLabels.editor },
  { value: "user", label: `${roleLabels.user} (ถอนสิทธิ์)` },
];

export function RoleSelect({ userId, name, role }: { userId: string; name: string; role: Role }) {
  const [pending, startTransition] = useTransition();
  // Shows the choice at once, and goes back if the change fails.
  const [value, setValue] = useState(role);

  function change(next: Role) {
    if (next === value) return;
    const warning =
      next === "user"
        ? `ถอนสิทธิ์เข้าหลังบ้านของ ${name}? บัญชียังใช้งานเว็บไซต์ได้ตามปกติ`
        : next === "admin"
          ? `ให้ ${name} เป็นผู้ดูแลระบบ? จะจัดการผู้ใช้ สิทธิ์ และลบข้อมูลได้`
          : null;
    if (warning && !confirm(warning)) return;

    const previous = value;
    setValue(next);
    startTransition(async () => {
      const result = await changeRole(userId, next);
      if (result.error) setValue(previous);
      showResult(result);
    });
  }

  return (
    <>
      <label htmlFor={`role-${userId}`} className="sr-only">สิทธิ์ของ {name}</label>
      <select
        id={`role-${userId}`}
        value={value}
        disabled={pending}
        onChange={(e) => change(e.target.value as Role)}
        className={`${field} min-w-44`}
      >
        {choices.map((c) => (
          <option key={c.value} value={c.value}>{c.label}</option>
        ))}
      </select>
    </>
  );
}
