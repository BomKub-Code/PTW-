import type { Metadata } from "next";
import { AdminPage, ComingSoon } from "@/components/admin/admin-page";

export const metadata: Metadata = { title: "ประวัติการเผยแพร่" };

export default function Page() {
  return (
    <AdminPage title="ประวัติการเผยแพร่" description="ย้อนกลับเวอร์ชันได้ถ้าเว็บมีปัญหา">
      <ComingSoon what="ประวัติการเผยแพร่" />
    </AdminPage>
  );
}
