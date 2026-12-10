import type { Metadata } from "next";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { LoginForm } from "@/components/login/login-form";

export const metadata: Metadata = {
  title: "เข้าสู่ระบบ | PTW",
};

export default function LoginPage() {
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
              เข้าสู่ระบบ
            </h1>
            <p className="mt-2 text-sm text-muted">
              ลงชื่อเข้าใช้เพื่อจัดการใบอนุญาตทำงานของคุณ
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-8">
            <LoginForm />
          </div>

          <p className="mt-6 text-center text-sm text-muted">
            ยังไม่มีบัญชี?{" "}
            <Link
              href="/register"
              className="font-medium text-accent transition-opacity duration-200 hover:underline"
            >
              สมัครสมาชิก
            </Link>
          </p>

          <p className="mt-4 text-center text-sm text-muted">
            <Link
              href="/"
              className="transition-colors duration-200 hover:text-foreground"
            >
              ← กลับหน้าแรก
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
