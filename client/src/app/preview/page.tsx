import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LandingPage } from "@/components/landing/landing-page";
import { requireStaff } from "@/lib/auth";
import { getEditorState } from "@/lib/page-content-server";

export const metadata: Metadata = {
  title: "ตัวอย่างหน้าแรก (ร่าง)",
  robots: { index: false, follow: false },
};

// The home page drawn from the saved draft, for staff to check before publishing.
async function DraftPreview() {
  await requireStaff();
  const state = await getEditorState();
  if (!state) {
    return <p className="px-6 py-16 text-center text-muted">โหลดร่างไม่สำเร็จ กรุณาลองใหม่อีกครั้ง</p>;
  }

  return (
    <LandingPage
      content={state.draft}
      banner={
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-foreground px-4 py-2.5 text-center text-sm text-background">
          <span>
            ตัวอย่างจากร่างที่บันทึกไว้
            {state.hasChanges ? " · ยังไม่เผยแพร่" : " · ตรงกับที่เผยแพร่อยู่"}
          </span>
          <Link href="/admin/content" className="underline underline-offset-4">
            กลับไปแก้ไข
          </Link>
        </div>
      }
    />
  );
}

export default function PreviewPage() {
  return (
    <Suspense fallback={<p className="px-6 py-16 text-center text-muted">กำลังโหลดตัวอย่าง...</p>}>
      <DraftPreview />
    </Suspense>
  );
}
