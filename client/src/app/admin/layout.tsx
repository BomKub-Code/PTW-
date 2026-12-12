import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { requireStaff } from "@/lib/auth";
import { countNewLeads } from "@/lib/leads";

export const metadata: Metadata = {
  title: { default: "หลังบ้าน", template: "%s | หลังบ้าน PTW" },
  robots: { index: false, follow: false },
};

// Checks the role on every request; nothing here is prerendered per user.
async function AdminFrame({ children }: { children: React.ReactNode }) {
  const user = await requireStaff();
  const newLeads = await countNewLeads();

  return (
    <div className="flex min-h-dvh flex-col bg-background lg:flex-row">
      <AdminSidebar user={user} badges={{ "/admin/leads": newLeads }} />
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    </div>
  );
}

function AdminLoading() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-background" role="status">
      <span className="text-sm text-muted">กำลังตรวจสอบสิทธิ์...</span>
    </div>
  );
}

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminFrame>{children}</AdminFrame>
    </Suspense>
  );
}
