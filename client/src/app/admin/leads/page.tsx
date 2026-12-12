import type { Metadata } from "next";
import { AdminPage, ComingSoon } from "@/components/admin/admin-page";

export const metadata: Metadata = { title: "คำขอเดโม" };

export default function Page() {
  return (
    <AdminPage title="คำขอเดโม" description="รายชื่อจากฟอร์มขอเดโมบนหน้าแรก">
      <ComingSoon what="คำขอเดโม" />
    </AdminPage>
  );
}
