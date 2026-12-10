import { LoginTrigger } from "@/components/login/login-trigger";
import { Reveal } from "./reveal";

export function CtaSection() {
  return (
    <section className="border-t border-border/70">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <Reveal className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-primary p-10 text-primary-foreground sm:flex-row sm:items-center sm:p-14">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              พร้อมเริ่มใช้งานระบบ PTW แล้วหรือยัง
            </h2>
            <p className="mt-2 text-sm opacity-80">
              เข้าสู่ระบบเพื่อยื่นคำขอและติดตามใบอนุญาตของคุณ
            </p>
          </div>
          <LoginTrigger className="inline-flex shrink-0 items-center justify-center rounded-full bg-background px-5 py-2.5 text-sm font-medium text-black transition-opacity duration-200 hover:opacity-90 dark:text-foreground">
            เข้าสู่ระบบ
          </LoginTrigger>
        </Reveal>
      </div>
    </section>
  );
}
