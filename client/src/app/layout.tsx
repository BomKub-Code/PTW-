import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";
import "./auth-animations.css";
import { Toaster } from "@/components/ui/toast";
import { siteDescription, siteName, siteTitle, siteUrl } from "./site";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: siteTitle, template: `%s | ${siteName}` },
  description: siteDescription,
  keywords: [
    "ระบบใบอนุญาตทำงาน",
    "ใบอนุญาตทำงาน",
    "Permit to Work",
    "work permit system",
    "ระบบขออนุญาตทำงาน",
    "งานที่ก่อให้เกิดความร้อน",
    "งานในที่อับอากาศ",
    "ความปลอดภัยในการทำงาน",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "th_TH",
    siteName,
    title: siteTitle,
    description: siteDescription,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: siteTitle, description: siteDescription },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={`${kanit.variable} motion-safe:scroll-smooth`}>
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
