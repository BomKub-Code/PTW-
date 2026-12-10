import { roles } from "./content";

export function RolesSection() {
  return (
    <section id="roles" className="scroll-mt-20 border-t border-border/70">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            ออกแบบตามบทบาทของแต่ละคน
          </h2>
          <p className="mt-4 text-muted">
            แต่ละบทบาทเห็นเฉพาะงานที่เกี่ยวข้อง ลดความสับสนและความเสี่ยงจากการอนุมัติผิดคน
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {roles.map((role) => (
            <div
              key={role.title}
              className="rounded-2xl border border-border bg-surface p-8"
            >
              <h3 className="text-base font-semibold">{role.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {role.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
