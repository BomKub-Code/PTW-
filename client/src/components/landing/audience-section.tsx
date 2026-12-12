import type { AudienceContent, WorkTypeIcon } from "@/lib/page-content";
import { Reveal } from "./reveal";

// Simple stroke icons, one per work type.
const iconPaths: Record<WorkTypeIcon, string> = {
  flame:
    "M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.5 1 2.5 2 3 0-3 0-5.5 1-8.5Z",
  box: "M4 8h16v12H4zM4 8l2-4h12l2 4M10 12h4",
  ladder: "M7 3v18M17 3v18M7 7h10M7 12h10M7 17h10",
  bolt: "M13 3 5 14h6l-1 7 8-11h-6l1-7Z",
  shovel: "M14 4l6 6M17 7l-8 8M6 14l4 4-3 3H3v-4l3-3Z",
  hook: "M12 3v8M8 3h8M12 11a4 4 0 1 1-4 4",
};

export function AudienceSection({ content }: { content: AudienceContent }) {
  return (
    <section id="audience" className="scroll-mt-20 border-t border-border/70">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {content.title}
          </h2>
          {content.description && (
            <p className="mt-4 text-muted">{content.description}</p>
          )}
        </Reveal>

        {content.workTypes.length > 0 && (
          <ul className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {content.workTypes.map((work, index) => (
              <Reveal as="li" key={index} delay={index * 60}>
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
                    {work.detail && (
                      <p className="mt-1 text-sm text-muted">{work.detail}</p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        )}

        {content.industries.length > 0 && (
          <Reveal className="mt-14 sm:mt-20">
            {content.industriesTitle && (
              <h3 className="mb-4 text-sm font-medium text-muted">
                {content.industriesTitle}
              </h3>
            )}
            <ul className="flex flex-wrap gap-2.5">
              {content.industries.map((industry, index) => (
                <li
                  key={index}
                  className="rounded-full border border-border bg-background px-4 py-2 text-sm"
                >
                  {industry}
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}
