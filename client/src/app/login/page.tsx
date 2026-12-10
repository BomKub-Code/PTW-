import type { Metadata } from "next";
import Link from "next/link";
import { LoginStage } from "@/components/login/login-stage";

export const metadata: Metadata = {
  title: "เข้าสู่ระบบ | PTW",
};

export default function LoginPage() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-border/70 bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
              P
            </span>
            <span className="text-base font-semibold tracking-tight">PTW</span>
          </Link>
        </nav>
      </header>

      <LoginStage />
    </div>
  );
}
