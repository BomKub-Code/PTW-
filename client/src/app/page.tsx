import type { Metadata } from "next";
import { baseOpenGraph } from "@/app/site";
import { AudienceSection } from "@/components/landing/audience-section";
import { ContactSection } from "@/components/landing/contact-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { Footer } from "@/components/landing/footer";
import { Hero } from "@/components/landing/hero";
import { Navbar } from "@/components/landing/navbar";
import { PainSection } from "@/components/landing/pain-section";
import { SimulatorSection } from "@/components/landing/simulator-section";

// Only the home page claims "/" as its canonical URL; other pages set their own.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...baseOpenGraph, url: "/" },
};

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <PainSection />
        <SimulatorSection />
        <AudienceSection />
        <FeaturesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
