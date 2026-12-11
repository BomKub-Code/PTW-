import { painPoints } from "./content";
import { Reveal } from "./reveal";

function Mark({ kind }: { kind: "before" | "after" }) {
  return (
    <span
      className={
        "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full " +
        (kind === "before"
          ? "bg-red-500/10 text-red-700"
          : "bg-primary/10 text-primary")
      }
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-3"
      >
        <path d={kind === "before" ? "M18 6 6 18M6 6l12 12" : "m5 12 5 5L20 7"} />
      </svg>
    </span>
  );
}

export function PainSection() {
  return (
    <section className="border-t border-border/70">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            ใบอนุญาตกระดาษ ทำให้งานช้าและเสี่ยงกว่าที่คิด
          </h2>
          <p className="mt-4 text-muted">
            ปัญหาที่ทีมความปลอดภัยเจอเกือบทุกวัน และสิ่งที่เปลี่ยนไปเมื่อย้ายมาใช้ระบบ
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 overflow-hidden rounded-2xl border border-border sm:mt-14">
            {/* Column labels on wide screens; each row labels itself on phones */}
            <div className="hidden grid-cols-2 border-b border-border text-sm font-medium md:grid">
              <p className="bg-background px-6 py-4 text-muted sm:px-8">
                ก่อนใช้ (กระดาษ)
              </p>
              <p className="bg-surface px-6 py-4 text-primary sm:px-8">
                หลังใช้ PTW
              </p>
            </div>
            <ul className="divide-y divide-border">
              {painPoints.map((point) => (
                <li key={point.before} className="grid md:grid-cols-2">
                  <div className="flex gap-3 bg-background px-6 py-5 sm:px-8">
                    <Mark kind="before" />
                    <p className="text-sm leading-relaxed text-muted">
                      <span className="sr-only">ก่อนใช้: </span>
                      {point.before}
                    </p>
                  </div>
                  <div className="flex gap-3 bg-surface px-6 py-5 sm:px-8">
                    <Mark kind="after" />
                    <p className="text-sm font-medium leading-relaxed">
                      <span className="sr-only">หลังใช้: </span>
                      {point.after}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
