import type { Metadata } from "next";
import { AdminPage, ComingSoon } from "@/components/admin/admin-page";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "ผู้ใช้และสิทธิ์" };

export default async function Page() {
  await requireAdmin();

  return (
    <AdminPage title="ผู้ใช้และสิทธิ์" description="กำหนดว่าบัญชีไหนเข้าหลังบ้านได้ และทำอะไรได้บ้าง">
      <ComingSoon what="ผู้ใช้และสิทธิ์" />
    </AdminPage>
  );
}
