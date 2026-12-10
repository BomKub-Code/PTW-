import { LoginTrigger } from "@/components/login/login-trigger";
import { delay } from "./motion";
import { PermitPreview } from "./permit-preview";
import { btnPrimary, btnSecondary } from "./styles";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-12 sm:gap-14 sm:px-6 sm:pb-24 sm:pt-24 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <p className="animate-fade-up inline-flex items-center rounded-full border border-border px-3.5 py-1 text-xs font-medium text-accent">
          Permit to Work Management
        </p>
        <h1
          className="animate-fade-up mt-6 text-[32px] font-semibold leading-[1.2] tracking-tight sm:text-5xl lg:text-[42px] xl:text-5xl"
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
          className="animate-fade-up mt-8 flex flex-col sm:mt-10 gap-3 sm:flex-row"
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
        className="animate-fade-up mx-auto w-full max-w-lg lg:max-w-none"
        style={delay(350)}
      >
        <div className="animate-float">
          <PermitPreview />
        </div>
      </div>
    </section>
  );
}
