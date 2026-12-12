import type { Metadata } from "next";

// Site-wide values for metadata, the sitemap and social previews.

// TODO: ตั้ง NEXT_PUBLIC_SITE_URL เป็นโดเมนจริงตอน deploy (เช่น https://ptw.example.com)
// `||`, not `??`: an env var that exists but is empty must fall back too.
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
);

export const siteName = "PTW";
export const siteTitle = "PTW | ระบบใบอนุญาตทำงาน (Permit to Work) ออนไลน์";
export const siteDescription =
  "ระบบจัดการใบอนุญาตทำงานออนไลน์ ยื่นคำขอ ประเมินความเสี่ยง อนุมัติ และปิดงานเสี่ยง เช่น งานที่เกิดความร้อน งานในที่อับอากาศ และงานบนที่สูง ในที่เดียว ตรวจสอบย้อนหลังได้ทุกขั้นตอน";

// Shared by the root layout and the home page. A page's openGraph replaces the
// layout's whole object rather than merging into it, so both spread this.
export const baseOpenGraph = {
  type: "website",
  locale: "th_TH",
  siteName,
  title: siteTitle,
  description: siteDescription,
} satisfies Metadata["openGraph"];
