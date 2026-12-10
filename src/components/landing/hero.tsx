import { LoginTrigger } from "@/components/login/login-trigger";
import { delay } from "./motion";
import { ApprovalSimulator } from "./approval-simulator";
import { btnPrimary, btnSecondary } from "./styles";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 pb-24 pt-20 sm:pt-24 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <p className="animate-fade-up inline-flex items-center rounded-full border border-border px-3.5 py-1 text-xs font-medium text-accent">
          Permit to Work Management
        </p>
        <h1
          className="animate-fade-up mt-6 text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:text-[56px]"
          style={delay(100)}
        >
          จัดการใบอนุญาตทำงาน
          <br className="hidden sm:block" />
          <span className="text-muted">อย่างปลอดภัยและเป็นระบบ</span>
        </h1>
        <p
          className="animate-fade-up mt-6 max-w-xl text-base font-light leading-relaxed text-muted sm:text-lg"
          style={delay(200)}
        >
          ยื่น ประเมิน อนุมัติ และติดตามใบอนุญาตทำงานทุกประเภทได้ในที่เดียว
          ลดความผิดพลาดจากเอกสาร และตรวจสอบย้อนหลังได้ทุกขั้นตอน
        </p>
        <div
          className="animate-fade-up mt-10 flex flex-col gap-3 sm:flex-row"
          style={delay(300)}
        >
          <LoginTrigger className={btnPrimary + " w-full sm:w-auto"}>
            เข้าสู่ระบบ
          </LoginTrigger>
          <a href="#workflow" className={btnSecondary + " w-full sm:w-auto"}>
            ดูขั้นตอนการทำงาน
          </a>
        </div>
      </div>

      <div
        id="simulator"
        className="animate-fade-up scroll-mt-24"
        style={delay(350)}
      >
        <ApprovalSimulator />
      </div>
    </section>
  );
}
