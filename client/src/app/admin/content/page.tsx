import type { Metadata } from "next";
import { AdminPage, ComingSoon } from "@/components/admin/admin-page";

export const metadata: Metadata = { title: "เนื้อหาหน้าเว็บ" };

export default function Page() {
  return (
    <AdminPage title="เนื้อหาหน้าเว็บ" description="แก้ข้อความแต่ละ section ของหน้าแรก แล้วเผยแพร่เมื่อพร้อม">
      <ComingSoon what="เนื้อหาหน้าเว็บ" />
    </AdminPage>
  );
}
