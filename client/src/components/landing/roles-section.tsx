import { roles } from "./content";
import { Reveal } from "./reveal";

export function RolesSection() {
  return (
    <section id="roles" className="scroll-mt-20 border-t border-border/70">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            ออกแบบตามบทบาทของแต่ละคน
          </h2>
          <p className="mt-4 text-muted">
            แต่ละบทบาทเห็นเฉพาะงานที่เกี่ยวข้อง ลดความสับสนและความเสี่ยงจากการอนุมัติผิดคน
          </p>
        </Reveal>
        <div className="mt-10 sm:mt-14 grid gap-6 md:grid-cols-3">
          {roles.map((role, index) => (
            <Reveal key={role.title} delay={index * 120}>
              <div className="h-full rounded-2xl border border-border bg-surface p-6 sm:p-8 transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_16px_32px_rgba(14,46,32,0.10)]">
                <h3 className="text-base font-semibold">{role.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {role.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
