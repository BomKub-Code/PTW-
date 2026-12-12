// Demo request types and labels, safe to import from client components.

export const LEAD_STATUSES = ["new", "contacted", "demo_scheduled", "not_interested"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const leadStatusLabels: Record<LeadStatus, string> = {
  new: "ใหม่",
  contacted: "ติดต่อแล้ว",
  demo_scheduled: "นัดเดโมแล้ว",
  not_interested: "ไม่สนใจ",
};

/** Chip colours: text and background, each passing 4.5:1. */
export const leadStatusStyles: Record<LeadStatus, string> = {
  new: "bg-[#fbefd9] text-[#7a4d10]",
  contacted: "bg-[#e3edf9] text-[#1f4f8a]",
  demo_scheduled: "bg-[#e3f1e9] text-primary",
  not_interested: "bg-[#edf1ef] text-muted",
};

export function isLeadStatus(value: unknown): value is LeadStatus {
  return typeof value === "string" && (LEAD_STATUSES as readonly string[]).includes(value);
}

/** Thai date and time in Bangkok, e.g. "12 ธ.ค. 2569 · 09:12". */
export function formatThaiDateTime(iso: string): string {
  const date = new Date(iso);
  const day = date.toLocaleDateString("th-TH", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Bangkok",
  });
  const time = date.toLocaleTimeString("th-TH", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Bangkok",
  });
  return `${day} · ${time}`;
}
