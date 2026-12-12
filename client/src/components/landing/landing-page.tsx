import { Fragment, type ReactNode } from "react";
import { sectionLinks, type PageContent, type SectionKey } from "@/lib/page-content";
import { AudienceSection } from "./audience-section";
import { ContactSection } from "./contact-section";
import { FeaturesSection } from "./features-section";
import { Footer } from "./footer";
import { Hero } from "./hero";
import { Navbar } from "./navbar";
import { PainSection } from "./pain-section";
import { SimulatorSection } from "./simulator-section";

/** The home page, drawn from content: the published copy, or a draft in preview. */
export function LandingPage({ content, banner }: { content: PageContent; banner?: ReactNode }) {
  const visible = new Set(content.layout.filter((item) => item.visible).map((item) => item.key));
  const links = sectionLinks(content.layout);

  const sections: Record<SectionKey, ReactNode> = {
    hero: <Hero content={content.hero} showSimulator={visible.has("simulator")} />,
    pain: <PainSection content={content.pain} />,
    simulator: <SimulatorSection content={content.simulator} />,
    audience: <AudienceSection content={content.audience} />,
    features: <FeaturesSection content={content.features} />,
    contact: <ContactSection content={content.contact} />,
  };

  return (
    <div className="flex flex-1 flex-col">
      {banner}
      <Navbar links={links} />
      <main className="flex-1">
        {content.layout.map((item) =>
          item.visible ? <Fragment key={item.key}>{sections[item.key]}</Fragment> : null,
        )}
      </main>
      <Footer links={links} />
    </div>
  );
}
