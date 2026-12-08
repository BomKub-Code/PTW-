import { LoginTrigger } from "@/components/login/login-trigger";
import { btnPrimary, btnSecondary } from "./styles";

export function Hero() {
  return (
    <section className="mx-auto max-w-4xl px-6 pb-24 pt-24 text-center sm:pt-32">
      <p className="mx-auto inline-flex items-center rounded-full border border-border px-3 py-1 text-xs font-medium text-accent">
        Permit to Work Management
      </p>
      <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
        จัดการใบอนุญาตทำงาน
        <br className="hidden sm:block" />
        <span className="text-muted">อย่างปลอดภัยและเป็นระบบ</span>
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
        ยื่น ประเมิน อนุมัติ และติดตามใบอนุญาตทำงานทุกประเภทได้ในที่เดียว
        ลดความผิดพลาดจากเอกสาร และตรวจสอบย้อนหลังได้ทุกขั้นตอน
      </p>
      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <LoginTrigger className={btnPrimary + " w-full sm:w-auto"}>
          เข้าสู่ระบบ
        </LoginTrigger>
        <a href="#workflow" className={btnSecondary + " w-full sm:w-auto"}>
          ดูขั้นตอนการทำงาน
        </a>
      </div>
    </section>
  );
}
