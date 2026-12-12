import type { ReactNode } from "react";

type AdminPageProps = {
  title: string;
  description?: string;
  /** Buttons on the right of the header. */
  actions?: ReactNode;
  children: ReactNode;
};

/** Header bar and padded body shared by every admin page. */
export function AdminPage({ title, description, actions, children }: AdminPageProps) {
  return (
    <>
      <header className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-border bg-surface px-4 py-4 sm:px-8 sm:py-[18px]">
        <div className="flex flex-col gap-0.5">
          <h1 className="text-[22px] font-medium">{title}</h1>
          {description && <p className="text-[13px] text-muted">{description}</p>}
        </div>
        {actions && <div className="ml-auto flex flex-wrap gap-2.5">{actions}</div>}
      </header>
      <div className="flex flex-1 flex-col gap-5 px-4 pb-12 pt-6 sm:px-8 sm:pt-7">{children}</div>
    </>
  );
}

/** Placeholder for a section that a later change fills in. */
export function ComingSoon({ what }: { what: string }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-border bg-surface px-6 py-16 text-center">
      <p className="text-base font-medium">{what}กำลังพัฒนา</p>
      <p className="max-w-md text-sm text-muted">ส่วนนี้จะใช้งานได้ในการอัปเดตถัดไป</p>
    </div>
  );
}
