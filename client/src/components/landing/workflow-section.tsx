import { steps } from "./content";
import { Reveal } from "./reveal";

export function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="scroll-mt-20 border-t border-border/70 bg-surface/60"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            ขั้นตอนการทำงาน
          </h2>
          <p className="mt-4 text-muted">
            จากคำขอจนถึงการปิดงาน ทุกขั้นตอนมีผู้รับผิดชอบและบันทึกชัดเจน
          </p>
        </Reveal>
        <ol className="mt-10 sm:mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal
              as="li"
              key={step.title}
              delay={index * 120}
              className="group"
            >
              <span className="flex size-10 items-center justify-center rounded-full border border-primary text-sm font-medium text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                {index + 1}
              </span>
              <h3 className="mt-5 text-base font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
