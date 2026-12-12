import type { Metadata } from "next";
import { baseOpenGraph } from "@/app/site";
import { LandingPage } from "@/components/landing/landing-page";
import { getPublishedContent } from "@/lib/page-content-server";

// Only the home page claims "/" as its canonical URL; other pages set their own.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...baseOpenGraph, url: "/" },
};

export default async function Home() {
  return <LandingPage content={await getPublishedContent()} />;
}
