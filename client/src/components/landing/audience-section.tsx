import { industries, workTypes } from "./content";
import { Reveal } from "./reveal";

type IconName = (typeof workTypes)[number]["icon"];

// Simple stroke icons, one per work type.
const iconPaths: Record<IconName, string> = {
  flame:
    "M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.5 1 2.5 2 3 0-3 0-5.5 1-8.5Z",
  box: "M4 8h16v12H4zM4 8l2-4h12l2 4M10 12h4",
  ladder: "M7 3v18M17 3v18M7 7h10M7 12h10M7 17h10",
  bolt: "M13 3 5 14h6l-1 7 8-11h-6l1-7Z",
  shovel: "M14 4l6 6M17 7l-8 8M6 14l4 4-3 3H3v-4l3-3Z",
  hook: "M12 3v8M8 3h8M12 11a4 4 0 1 1-4 4",
};

export function AudienceSection() {
  return (
    <section id="audience" className="scroll-mt-20 border-t border-border/70">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            รองรับงานเสี่ยงที่ต้องขออนุญาต
          </h2>
          <p className="mt-4 text-muted">
            ตั้งค่าแบบฟอร์มและขั้นตอนอนุมัติแยกตามประเภทงาน
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {workTypes.map((work, index) => (
            <Reveal as="li" key={work.title} delay={index * 60}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-border bg-surface p-5 sm:p-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-6"
                  >
                    <path d={iconPaths[work.icon]} />
                  </svg>
                </span>
                <div>
                  <h3 className="text-base font-semibold">{work.title}</h3>
                  <p className="mt-1 text-sm text-muted">{work.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-14 sm:mt-20">
          <h3 className="text-sm font-medium text-muted">
            เหมาะกับองค์กรที่มีงานเสี่ยงในพื้นที่ปฏิบัติงาน เช่น
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {industries.map((industry) => (
              <li
                key={industry}
                className="rounded-full border border-border bg-background px-4 py-2 text-sm"
              >
                {industry}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
