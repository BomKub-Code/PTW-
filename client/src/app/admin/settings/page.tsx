import type { Metadata } from "next";
import { AdminPage, ComingSoon } from "@/components/admin/admin-page";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "ตั้งค่าเว็บไซต์" };

export default async function Page() {
  await requireAdmin();

  return (
    <AdminPage title="ตั้งค่าเว็บไซต์" description="ข้อมูลบริษัท ช่องทางติดต่อ SEO และนโยบายความเป็นส่วนตัว">
      <ComingSoon what="ตั้งค่าเว็บไซต์" />
    </AdminPage>
  );
}
