import type { SimulatorContent } from "@/lib/page-content";
import { ApprovalSimulator } from "./approval-simulator";
import { Reveal } from "./reveal";

export function SimulatorSection({ content }: { content: SimulatorContent }) {
  return (
    <section id="simulator" className="scroll-mt-20 border-t border-border/70">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal className="max-w-2xl">
          {content.eyebrow && (
            <p className="mb-2 text-sm font-medium text-accent">
              {content.eyebrow}
            </p>
          )}
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {content.title}
          </h2>
          {content.description && (
            <p className="mt-4 text-muted">{content.description}</p>
          )}
        </Reveal>
        <Reveal delay={100} className="mt-10 sm:mt-14">
          <ApprovalSimulator />
        </Reveal>
      </div>
    </section>
  );
}
