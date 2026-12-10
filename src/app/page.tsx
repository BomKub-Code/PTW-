import { LoginModalProvider } from "@/components/login/login-modal";
import { CtaSection } from "@/components/landing/cta-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { Footer } from "@/components/landing/footer";
import { Hero } from "@/components/landing/hero";
import { Navbar } from "@/components/landing/navbar";
import { RolesSection } from "@/components/landing/roles-section";
import { SimulatorSection } from "@/components/landing/simulator-section";
import { WorkflowSection } from "@/components/landing/workflow-section";

export default function Home() {
  return (
    <LoginModalProvider>
      <div className="flex flex-1 flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <FeaturesSection />
          <WorkflowSection />
          <SimulatorSection />
          <RolesSection />
          <CtaSection />
        </main>
        <Footer />
      </div>
    </LoginModalProvider>
  );
}
