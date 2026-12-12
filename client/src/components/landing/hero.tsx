import type { HeroContent } from "@/lib/page-content";
import { delay } from "./motion";
import { PermitPreview } from "./permit-preview";
import { btnPrimary, btnSecondary } from "./styles";

export function Hero({
  content,
  showSimulator,
}: {
  content: HeroContent;
  showSimulator: boolean;
}) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-12 sm:gap-14 sm:px-6 sm:pb-24 sm:pt-24 lg:grid-cols-[1.15fr_1fr]">
      <div>
        {content.eyebrow && (
          <p className="animate-fade-up mb-6 inline-flex items-center rounded-full border border-border px-3.5 py-1 text-xs font-medium text-accent">
            {content.eyebrow}
          </p>
        )}
        <h1
          className="animate-fade-up text-[32px] font-semibold leading-[1.2] tracking-tight sm:text-5xl lg:text-[42px] xl:text-5xl"
          style={delay(100)}
        >
          {content.title}
          {content.titleMuted && (
            <>
              {" "}
              <br className="hidden sm:block" />
              <span className="text-muted">{content.titleMuted}</span>
            </>
          )}
        </h1>
        <p
          className="animate-fade-up mt-6 max-w-xl text-base font-light leading-relaxed text-muted sm:text-lg"
          style={delay(200)}
        >
          {content.description}
        </p>
        <div
          className="animate-fade-up mt-8 flex flex-col sm:mt-10 gap-3 sm:flex-row"
          style={delay(300)}
        >
          <a href="#contact" className={btnPrimary + " w-full sm:w-auto"}>
            {content.primaryCta}
          </a>
          {showSimulator && (
            <a href="#simulator" className={btnSecondary + " w-full sm:w-auto"}>
              {content.secondaryCta}
            </a>
          )}
        </div>
      </div>

      <div
        className="animate-fade-up mx-auto w-full max-w-lg lg:max-w-none"
        style={delay(350)}
      >
        <div className="animate-float">
          <PermitPreview />
        </div>
      </div>
    </section>
  );
}
