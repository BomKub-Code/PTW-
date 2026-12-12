import { leadStatusLabels, leadStatusStyles, type LeadStatus } from "@/lib/leads-shared";

export function StatusChip({ status }: { status: LeadStatus }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[13px] ${leadStatusStyles[status]}`}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {leadStatusLabels[status]}
    </span>
  );
}
