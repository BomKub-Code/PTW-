import type { Metadata } from "next";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "เข้าสู่ระบบ | ระบบ PTW",
};

export default function LoginPage() {
  return (
    <div className="flex flex-1 items-center justify-center px-6 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            PTW
          </p>
          <h1 className="mt-2 text-2xl font-bold">เข้าสู่ระบบ</h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            ระบบใบอนุญาตทำงาน (Permit to Work)
          </p>
        </div>

        <div className="rounded-2xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-zinc-900">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
