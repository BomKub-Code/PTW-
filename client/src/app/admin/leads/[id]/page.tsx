import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminPage } from "@/components/admin/admin-page";
import { DeleteLeadButton, LeadFollowUpForm, LeadNoteForm } from "@/components/admin/lead-forms";
import { StatusChip } from "@/components/admin/status-chip";
import { requireStaff } from "@/lib/auth";
import { getLead, listLeadNotes, listStaff } from "@/lib/leads";
import { formatThaiDateTime } from "@/lib/leads-shared";

export const metadata: Metadata = { title: "รายละเอียดคำขอเดโม" };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const card = "flex flex-col rounded-2xl border border-border bg-surface px-6 py-[22px]";
const outlineBtn =
  "inline-flex h-11 items-center gap-2 rounded-full border border-border bg-surface px-[18px] text-sm text-foreground transition-colors duration-200 hover:border-primary";

/** A stored time as the value a Bangkok datetime-local input expects. */
function toBangkokInput(iso: string | null): string {
  if (!iso) return "";
  const shifted = new Date(new Date(iso).getTime() + 7 * 60 * 60 * 1000);
  return shifted.toISOString().slice(0, 16);
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="text-[13px] text-muted">{label}</dt>
      <dd className="break-words text-[15px]">{children}</dd>
    </div>
  );
}

export default async function LeadPage({ params }: PageProps<"/admin/leads/[id]">) {
  const user = await requireStaff();
  const { id } = await params;
  if (!UUID.test(id)) notFound();

  const lead = await getLead(id);
  if (!lead) notFound();

  const [notes, staff] = await Promise.all([listLeadNotes(id), listStaff()]);

  return (
    <AdminPage
      title={lead.name}
      description={`${lead.company} · ส่งคำขอเมื่อ ${formatThaiDateTime(lead.created_at)}`}
      actions={
        <>
          <a href={`mailto:${lead.email}`} className={outlineBtn}>ส่งอีเมล</a>
          <a href={`tel:${lead.phone.replace(/[^0-9+]/g, "")}`} className={outlineBtn}>โทร</a>
        </>
      }
    >
      <Link href="/admin/leads" className="self-start py-1.5 text-sm text-primary hover:underline">
        ← กลับไปที่คำขอเดโม
      </Link>

      <div className="flex flex-wrap items-start gap-5">
        <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-5">
          <section className={`${card} gap-[18px]`}>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-base font-medium">ข้อมูลจากฟอร์ม</h2>
              <StatusChip status={lead.status} />
            </div>
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              <Detail label="ชื่อ-นามสกุล">{lead.name}</Detail>
              <Detail label="บริษัท / หน่วยงาน">{lead.company}</Detail>
              <Detail label="อีเมลที่ทำงาน">
                <a href={`mailto:${lead.email}`} className="text-primary hover:underline">{lead.email}</a>
              </Detail>
              <Detail label="เบอร์โทร">{lead.phone}</Detail>
              <Detail label="จำนวนพนักงานในพื้นที่ปฏิบัติงาน">{lead.company_size || "ไม่ได้ระบุ"}</Detail>
              <Detail label="ช่องทาง">ฟอร์มขอเดโมฟรี · หน้าแรก</Detail>
            </dl>
            <div className="flex flex-col gap-1.5 border-t border-[#e1ece6] pt-4">
              <span className="text-[13px] text-muted">รายละเอียดเพิ่มเติม</span>
              <p className="whitespace-pre-line break-words text-[15px] leading-relaxed">
                {lead.message || <span className="text-muted">ไม่ได้ระบุ</span>}
              </p>
            </div>
          </section>

          <section className={`${card} gap-[18px]`}>
            <h2 className="text-base font-medium">บันทึกและประวัติ</h2>
            <LeadNoteForm id={lead.id} />
            <ol className="flex flex-col gap-[18px]">
              {notes.map((note) => (
                <li key={note.id} className="flex gap-3.5">
                  <span
                    aria-hidden="true"
                    className={`mt-[7px] size-2.5 shrink-0 rounded-full ${note.kind === "event" ? "bg-[#9fb5aa]" : "bg-primary"}`}
                  />
                  <div className="flex min-w-0 flex-col gap-1">
                    <span className="text-[13px] text-muted">
                      <strong className="font-medium text-foreground">
                        {note.author?.full_name || note.author?.email || "ผู้ใช้ที่ถูกลบ"}
                      </strong>{" "}
                      · {formatThaiDateTime(note.created_at)}
                    </span>
                    <p className={`whitespace-pre-line break-words ${note.kind === "event" ? "text-sm text-muted" : "text-[15px] leading-relaxed"}`}>
                      {note.body}
                    </p>
                  </div>
                </li>
              ))}
              <li className="flex gap-3.5">
                <span aria-hidden="true" className="mt-[7px] size-2.5 shrink-0 rounded-full bg-[#9fb5aa]" />
                <div className="flex flex-col gap-1">
                  <span className="text-[13px] text-muted">
                    <strong className="font-medium text-foreground">ระบบ</strong> · {formatThaiDateTime(lead.created_at)}
                  </span>
                  <p className="text-sm text-muted">ได้รับคำขอจากฟอร์มขอเดโม</p>
                </div>
              </li>
            </ol>
          </section>
        </div>

        <div className="flex w-full flex-[1_1_300px] flex-col gap-5 lg:max-w-[380px]">
          <section className={`${card} gap-4`}>
            <h2 className="text-base font-medium">การติดตาม</h2>
            <LeadFollowUpForm
              id={lead.id}
              status={lead.status}
              assignedTo={lead.assigned_to}
              demoAt={toBangkokInput(lead.demo_at)}
              staff={staff.map((s) => ({ id: s.id, label: s.full_name || s.email }))}
            />
          </section>

          {user.role === "admin" && (
            <section aria-labelledby="pdpa" className={`${card} gap-3`}>
              <h2 id="pdpa" className="text-base font-medium">ข้อมูลส่วนบุคคล</h2>
              <p className="text-sm leading-relaxed text-muted">
                ใช้เมื่อเจ้าของข้อมูลขอให้ลบตามสิทธิ์ใน PDPA หรือเมื่อครบระยะเวลาเก็บข้อมูล
              </p>
              <DeleteLeadButton id={lead.id} />
            </section>
          )}
        </div>
      </div>
    </AdminPage>
  );
}
