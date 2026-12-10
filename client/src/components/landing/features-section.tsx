import { features } from "./content";
import { Reveal } from "./reveal";

export function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-20 border-t border-border/70">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            ทุกอย่างที่ทีมต้องใช้ ในระบบเดียว
          </h2>
          <p className="mt-4 text-muted">
            ออกแบบมาเพื่อให้การขอและอนุมัติใบอนุญาตเป็นไปตามมาตรฐานความปลอดภัย
            โดยไม่ทำให้งานช้าลง
          </p>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-10 sm:mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-background p-6 sm:p-8 transition-colors duration-200 hover:bg-surface"
              >
                <h3 className="text-base font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
