import type { Metadata } from "next";
import Link from "next/link";
import { AdminPage } from "@/components/admin/admin-page";
import { requireStaff } from "@/lib/auth";
import { countLeadsByStatus, listLeads } from "@/lib/leads";
import { StatusChip } from "@/components/admin/status-chip";
import {
  formatThaiDateTime,
  isLeadStatus,
  LEAD_STATUSES,
  leadStatusLabels,
  type LeadStatus,
} from "@/lib/leads-shared";

export const metadata: Metadata = { title: "คำขอเดโม" };

const th = "bg-[#f6faf8] px-4 py-3 text-left text-[13px] font-medium text-muted";
const td = "px-4 py-3.5 align-middle text-sm";

function Stat({ label, value, note }: { label: string; value: number; note: string }) {
  return (
    <div className="flex flex-1 basis-44 flex-col gap-1 rounded-[14px] border border-border bg-surface px-[18px] py-4">
      <span className="text-[13px] text-muted">{label}</span>
      <span className="text-[28px] font-medium leading-tight">{value}</span>
      <span className="text-xs text-muted">{note}</span>
    </div>
  );
}

export default async function LeadsPage({ searchParams }: PageProps<"/admin/leads">) {
  await requireStaff();
  const params = await searchParams;
  const status = isLeadStatus(params.status) ? params.status : undefined;
  const q = typeof params.q === "string" ? params.q : "";

  const [leads, counts] = await Promise.all([listLeads({ status, q }), countLeadsByStatus()]);

  const filters: { key: LeadStatus | undefined; label: string; count: number }[] = [
    { key: undefined, label: "ทั้งหมด", count: counts.all },
    ...LEAD_STATUSES.map((s) => ({ key: s, label: leadStatusLabels[s], count: counts[s] })),
  ];

  function filterHref(key: LeadStatus | undefined) {
    const search = new URLSearchParams();
    if (key) search.set("status", key);
    if (q) search.set("q", q);
    const qs = search.toString();
    return qs ? `/admin/leads?${qs}` : "/admin/leads";
  }

  return (
    <AdminPage title="คำขอเดโม" description="รายชื่อจากฟอร์มขอเดโมฟรีบนหน้าแรก">
      <div className="flex flex-wrap gap-3.5">
        <Stat label="รอติดต่อกลับ" value={counts.new} note="คำขอใหม่ที่ยังไม่มีคนติดต่อ" />
        <Stat label="นัดเดโมแล้ว" value={counts.demo_scheduled} note={`จากทั้งหมด ${counts.all} คำขอ`} />
        <Stat label="ทั้งหมด" value={counts.all} note="คำขอที่เก็บอยู่ในระบบ" />
      </div>

      <section className="overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="flex flex-wrap items-center gap-2.5 p-4">
          <nav aria-label="กรองตามสถานะ" className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const active = f.key === status;
              return (
                <Link
                  key={f.label}
                  href={filterHref(f.key)}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-3.5 text-sm transition-colors duration-200 ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-surface text-foreground hover:border-primary"
                  }`}
                >
                  {f.label} <span className="opacity-75">{f.count}</span>
                </Link>
              );
            })}
          </nav>
          <form action="/admin/leads" className="ml-auto flex min-w-0 flex-[0_1_300px] gap-2">
            {status && <input type="hidden" name="status" value={status} />}
            <label htmlFor="lead-search" className="sr-only">ค้นหาคำขอ</label>
            <input
              id="lead-search"
              name="q"
              type="search"
              defaultValue={q}
              placeholder="ค้นหาชื่อ บริษัท หรืออีเมล"
              className="h-11 min-w-0 flex-1 rounded-full border border-border bg-surface px-4 text-sm outline-none focus:border-primary focus:ring-3 focus:ring-primary/15"
            />
          </form>
        </div>

        {leads.length === 0 ? (
          <p className="border-t border-[#e1ece6] px-4 py-14 text-center text-sm text-muted">
            {q || status ? "ไม่พบคำขอที่ตรงกับเงื่อนไข" : "ยังไม่มีคำขอเดโม เมื่อมีคนกรอกฟอร์มบนหน้าแรก รายชื่อจะแสดงที่นี่"}
          </p>
        ) : (
          <div className="overflow-x-auto border-t border-[#e1ece6]">
            <table className="w-full min-w-[820px] border-separate border-spacing-0 [&_tbody_tr:last-child_:is(td,th)]:border-b-0 [&_:is(td,th)]:border-b [&_:is(td,th)]:border-[#e1ece6]">
              <thead>
                <tr>
                  <th scope="col" className={`${th} w-[26%]`}>ผู้ติดต่อ / บริษัท</th>
                  <th scope="col" className={`${th} w-[26%]`}>อีเมล / เบอร์โทร</th>
                  <th scope="col" className={`${th} w-[16%]`}>ขนาดองค์กร</th>
                  <th scope="col" className={`${th} w-[14%]`}>สถานะ</th>
                  <th scope="col" className={`${th} w-[18%]`}>วันที่ส่ง</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:[&>*]:bg-[#f6faf8]">
                    <th scope="row" className={`${td} text-left font-normal`}>
                      <Link href={`/admin/leads/${lead.id}`} className="flex flex-col gap-0.5">
                        <span className="font-medium text-foreground hover:underline">{lead.name}</span>
                        <span className="text-[13px] text-muted">{lead.company}</span>
                      </Link>
                    </th>
                    <td className={td}>
                      <div className="flex flex-col gap-0.5">
                        <a href={`mailto:${lead.email}`} className="break-all text-primary hover:underline">{lead.email}</a>
                        <span className="text-[13px] text-muted">{lead.phone}</span>
                      </div>
                    </td>
                    <td className={`${td} text-muted`}>{lead.company_size || "—"}</td>
                    <td className={td}><StatusChip status={lead.status} /></td>
                    <td className={`${td} whitespace-nowrap text-muted`}>{formatThaiDateTime(lead.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {leads.length > 0 && (
          <p className="border-t border-[#e1ece6] px-4 py-3.5 text-[13px] text-muted">
            แสดง {leads.length} รายการ{leads.length === 200 ? " (ล่าสุด 200 รายการ ใช้ค้นหาเพื่อดูรายการเก่ากว่า)" : ""}
          </p>
        )}
      </section>
    </AdminPage>
  );
}
