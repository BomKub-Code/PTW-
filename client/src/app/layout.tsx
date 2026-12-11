import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";
import "./auth-animations.css";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "PTW | ระบบใบอนุญาตทำงาน",
  description: "ระบบจัดการใบอนุญาตทำงาน (Permit to Work)",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={`${kanit.variable} motion-safe:scroll-smooth`}>
      <body>{children}</body>
    </html>
  );
}
