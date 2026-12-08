import Link from "next/link";

const features = [
  {
    title: "ขอใบอนุญาตทำงาน",
    description:
      "ยื่นคำขอใบอนุญาตทำงานออนไลน์ ระบุพื้นที่ ลักษณะงาน และผู้รับผิดชอบได้ในที่เดียว",
  },
  {
    title: "ประเมินความเสี่ยง",
    description:
      "บันทึกการวิเคราะห์อันตรายและมาตรการควบคุมก่อนเริ่มงาน เพื่อลดอุบัติเหตุในพื้นที่ทำงาน",
  },
  {
    title: "อนุมัติหลายระดับ",
    description:
      "กระบวนการอนุมัติตามลำดับขั้นของแต่ละหน่วยงาน พร้อมบันทึกผู้อนุมัติและเวลาทุกขั้นตอน",
  },
  {
    title: "ติดตามและปิดงาน",
    description:
      "ตรวจสอบสถานะใบอนุญาตแบบเรียลไทม์ และปิดใบอนุญาตเมื่องานเสร็จสิ้นอย่างปลอดภัย",
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-black/10 dark:border-white/10">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-lg font-bold tracking-tight">PTW</span>
          <Link
            href="/login"
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            เข้าสู่ระบบ
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-6 py-20 text-center sm:py-28">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            Permit to Work System
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            ระบบใบอนุญาตทำงาน
            <span className="block text-zinc-500 dark:text-zinc-400">
              เพื่อความปลอดภัยในทุกการทำงาน
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
            จัดการการขอ อนุมัติ และติดตามใบอนุญาตทำงานที่มีความเสี่ยงสูง
            ให้เป็นระบบ โปร่งใส และตรวจสอบย้อนหลังได้
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/login"
              className="w-full rounded-lg bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-700 sm:w-auto dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              เข้าสู่ระบบเพื่อใช้งาน
            </Link>
            <a
              href="#features"
              className="w-full rounded-lg border border-black/15 px-6 py-3 text-sm font-medium transition hover:bg-black/5 sm:w-auto dark:border-white/20 dark:hover:bg-white/10"
            >
              ดูฟีเจอร์ของระบบ
            </a>
          </div>
        </section>

        <section
          id="features"
          className="border-t border-black/10 bg-black/[0.02] py-20 dark:border-white/10 dark:bg-white/[0.03]"
        >
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-center text-2xl font-bold sm:text-3xl">
              ฟีเจอร์หลัก
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-zinc-900"
                >
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/10 dark:border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-6 text-sm text-zinc-500 sm:flex-row">
          <span>ระบบ PTW</span>
          <Link href="/login" className="hover:text-foreground">
            เข้าสู่ระบบ
          </Link>
        </div>
      </footer>
    </div>
  );
}
