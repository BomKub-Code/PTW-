import { AudienceSection } from "@/components/landing/audience-section";
import { ContactSection } from "@/components/landing/contact-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { Footer } from "@/components/landing/footer";
import { Hero } from "@/components/landing/hero";
import { Navbar } from "@/components/landing/navbar";
import { PainSection } from "@/components/landing/pain-section";
import { RolesSection } from "@/components/landing/roles-section";
import { SimulatorSection } from "@/components/landing/simulator-section";
import { WorkflowSection } from "@/components/landing/workflow-section";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <PainSection />
        <SimulatorSection />
        <FeaturesSection />
        <AudienceSection />
        <WorkflowSection />
        <RolesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
