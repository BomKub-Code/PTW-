import type { Metadata } from "next";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { RegisterForm } from "@/components/login/register-form";

export const metadata: Metadata = {
  title: "สมัครสมาชิก | PTW",
};

export default function RegisterPage() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-border/70 bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
              P
            </span>
            <span className="text-base font-semibold tracking-tight">PTW</span>
          </Link>
          <ThemeToggle />
        </nav>
      </header>

      <main className="flex flex-1 items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <div className="mb-8 text-center">
            <p className="text-sm font-medium text-accent">Permit to Work</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
              สมัครสมาชิก
            </h1>
            <p className="mt-2 text-sm text-muted">
              สร้างบัญชีเพื่อเริ่มใช้งานระบบใบอนุญาตทำงาน
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-8">
            <RegisterForm />
          </div>

          <p className="mt-6 text-center text-sm text-muted">
            มีบัญชีอยู่แล้ว?{" "}
            <Link
              href="/login"
              className="font-medium text-accent transition-opacity duration-200 hover:underline"
            >
              เข้าสู่ระบบ
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
