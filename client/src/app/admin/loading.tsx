// Shown while an admin page checks the role and loads its data. Every admin
// page does its own check, since the layout is not re-run when moving between
// pages, so each page needs this boundary.
export default function AdminPageLoading() {
  return (
    <div role="status" className="flex flex-1 flex-col">
      <div className="border-b border-border bg-surface px-4 py-4 sm:px-8 sm:py-[18px]">
        <div className="h-7 w-48 animate-pulse rounded-lg bg-background" />
        <div className="mt-2 h-4 w-72 max-w-full animate-pulse rounded bg-background" />
      </div>
      <div className="px-4 pt-6 sm:px-8 sm:pt-7">
        <div className="h-64 animate-pulse rounded-2xl border border-border bg-surface" />
      </div>
      <span className="sr-only">กำลังโหลด...</span>
    </div>
  );
}
