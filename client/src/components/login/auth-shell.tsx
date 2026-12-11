import Link from "next/link";
import type { ReactNode } from "react";

type AuthShellProps = {
  title: string;
  subtitle: string;
  /** The line under the form, e.g. a link to the other auth page. */
  footer: ReactNode;
  children: ReactNode;
};

/** Minimal layout shared by /login and /register. */
export function AuthShell({ title, subtitle, footer, children }: AuthShellProps) {
  return (
    <div className="flex flex-1 flex-col">
      <header className="flex items-center justify-between px-4 py-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-xs font-semibold text-primary-foreground">
            P
          </span>
          <span className="text-base font-semibold tracking-tight">PTW</span>
        </Link>
        <Link
          href="/"
          className="text-sm text-muted transition-colors duration-200 hover:text-foreground"
        >
          ← กลับหน้าแรก
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 pb-16 pt-8">
        <div className="animate-fade-up flex w-full max-w-[380px] flex-col gap-8">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-[32px] font-medium tracking-tight">{title}</h1>
            <p className="text-[15px] font-light text-muted">{subtitle}</p>
          </div>

          {children}

          <hr className="border-border" />

          <p className="text-center text-sm font-light text-muted">{footer}</p>
        </div>
      </main>
    </div>
  );
}

export const footerLinkClass = "font-medium text-primary hover:underline";
