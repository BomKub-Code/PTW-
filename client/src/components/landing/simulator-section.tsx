import { ApprovalSimulator } from "./approval-simulator";
import { Reveal } from "./reveal";

export function SimulatorSection() {
  return (
    <section id="simulator" className="scroll-mt-20 border-t border-border/70">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium text-accent">ลองเล่นได้เลย</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            ทดลองอนุมัติใบอนุญาต
          </h2>
          <p className="mt-4 text-muted">
            สวมบทบาทผู้ขอใบอนุญาต ผู้ตรวจความปลอดภัย และผู้อนุมัติ แล้วพาใบอนุญาตหนึ่งใบไปตั้งแต่ยื่นคำขอจนปิดงาน
            เป็นการจำลองเท่านั้น ไม่มีการบันทึกข้อมูลจริง
          </p>
        </Reveal>
        <Reveal delay={100} className="mt-10 sm:mt-14">
          <ApprovalSimulator />
        </Reveal>
      </div>
    </section>
  );
}
