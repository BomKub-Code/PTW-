import { steps } from "./content";

export function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="scroll-mt-20 border-t border-border/70 bg-surface/60"
    >
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            ขั้นตอนการทำงาน
          </h2>
          <p className="mt-4 text-muted">
            จากคำขอจนถึงการปิดงาน ทุกขั้นตอนมีผู้รับผิดชอบและบันทึกชัดเจน
          </p>
        </div>
        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="flex size-10 items-center justify-center rounded-full border border-primary text-sm font-medium text-primary">
                {index + 1}
              </span>
              <h3 className="mt-5 text-base font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
