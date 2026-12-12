import type { Metadata } from "next";
import { AdminPage } from "@/components/admin/admin-page";
import { PublishButton, SectionEditor, SectionList } from "@/components/admin/content-editor";
import { requireStaff } from "@/lib/auth";
import { formatThaiDateTime } from "@/lib/leads-shared";
import { isSectionKey, SECTION_KEYS, type PageContent, type SectionKey } from "@/lib/page-content";
import { getEditorState } from "@/lib/page-content-server";

export const metadata: Metadata = { title: "เนื้อหาหน้าเว็บ" };

const card = "rounded-2xl border border-border bg-surface";
const outlineBtn =
  "inline-flex h-11 items-center gap-2 rounded-full border border-border bg-surface px-[18px] text-sm text-foreground transition-colors duration-200 hover:border-primary";

function summaries(content: PageContent): Record<SectionKey, string> {
  return {
    hero: "หัวข้อหลักและปุ่ม",
    pain: `ก่อนใช้ / หลังใช้ · ${content.pain.items.length} แถว`,
    simulator: "หัวข้อและคำบรรยาย",
    audience: `ประเภทงาน ${content.audience.workTypes.length} · อุตสาหกรรม ${content.audience.industries.length}`,
    features: `${content.features.items.length} การ์ด`,
    contact: `ข้อความและสิ่งที่ได้รับ ${content.contact.perks.length} ข้อ`,
  };
}

export default async function Page({ searchParams }: PageProps<"/admin/content">) {
  const user = await requireStaff();
  const { section } = await searchParams;
  const active: SectionKey = isSectionKey(section) ? section : "hero";

  const state = await getEditorState();
  if (!state) {
    return (
      <AdminPage title="เนื้อหาหน้าเว็บ">
        <div className={`${card} flex flex-col gap-2 px-6 py-10 text-center`}>
          <p className="font-medium">โหลดเนื้อหาไม่สำเร็จ</p>
          <p className="text-sm text-muted">
            ตรวจว่ารัน migration <code>20261214000000_page_content.sql</code> ใน Supabase แล้ว จากนั้นลองรีเฟรชหน้านี้
          </p>
        </div>
      </AdminPage>
    );
  }

  const { draft, published } = state;
  const changed = SECTION_KEYS.filter(
    (key) => JSON.stringify(draft[key]) !== JSON.stringify(published[key]),
  );
  const layoutChanged = JSON.stringify(draft.layout) !== JSON.stringify(published.layout);
  const visible = draft.layout.find((item) => item.key === active)?.visible ?? true;

  const lastPublished = state.publishedAt
    ? `เผยแพร่ล่าสุด ${formatThaiDateTime(state.publishedAt)}${state.publishedBy ? ` โดย ${state.publishedBy}` : ""}`
    : "ยังไม่เคยเผยแพร่ เว็บใช้ข้อความเริ่มต้นอยู่";

  return (
    <AdminPage
      title="เนื้อหาหน้าเว็บ"
      description={`หน้าแรก · ${lastPublished}`}
      actions={
        <>
          {state.hasChanges && (
            <span className="flex items-center gap-1.5 self-center rounded-full bg-[#fbefd9] px-3 py-1 text-[13px] text-[#7a4d10]">
              <span aria-hidden="true" className="size-[7px] rounded-full bg-accent" />
              มีการแก้ไขที่ยังไม่เผยแพร่
            </span>
          )}
          <a href="/preview" target="_blank" rel="noopener" className={outlineBtn}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-[18px]">
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
            </svg>
            ดูตัวอย่าง
          </a>
          {user.role === "admin" ? (
            <PublishButton hasChanges={state.hasChanges} />
          ) : (
            <span className="self-center text-[13px] text-muted">ผู้ดูแลระบบเป็นผู้เผยแพร่</span>
          )}
        </>
      }
    >
      <div className="flex flex-wrap items-start gap-6">
        <section aria-labelledby="sections-title" className={`${card} w-full max-w-[380px] flex-[1_1_300px] px-3.5 py-[18px]`}>
          <div className="flex items-baseline justify-between gap-3 px-2 pb-3">
            <h2 id="sections-title" className="text-base font-medium">Section ในหน้าแรก</h2>
            {layoutChanged && <span className="text-xs text-[#7a4d10]">ลำดับยังไม่เผยแพร่</span>}
          </div>
          <SectionList layout={draft.layout} active={active} changed={changed} summaries={summaries(draft)} />
          <p className="px-2 pt-3 text-xs leading-relaxed text-muted">
            ใช้ลูกศรเพื่อเรียงลำดับ และรูปตาเพื่อซ่อนหรือแสดง Hero อยู่บนสุดเสมอ ส่วนขอเดโมซ่อนไม่ได้
          </p>
        </section>

        <section className={`${card} min-w-0 flex-[999_1_480px] px-5 pb-7 pt-6 sm:px-7`}>
          <SectionEditor
            key={active}
            sectionKey={active}
            saved={draft[active] as unknown as Record<string, string>}
            changed={changed.includes(active)}
            visible={visible}
          />
        </section>
      </div>
    </AdminPage>
  );
}
