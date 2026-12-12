import type { Metadata } from "next";
import { AdminPage } from "@/components/admin/admin-page";
import { initials, roleLabels } from "@/components/admin/nav-items";
import { GrantRoleForm, RoleSelect } from "@/components/admin/user-forms";
import { requireAdmin, type Role } from "@/lib/auth";
import { formatThaiDateTime } from "@/lib/leads-shared";
import { listStaffAccounts } from "@/lib/users";

export const metadata: Metadata = { title: "ผู้ใช้และสิทธิ์" };

const card = "rounded-2xl border border-border bg-surface";
const th = "bg-[#f6faf8] px-4 py-3 text-left text-[13px] font-medium text-muted";
const td = "px-4 py-3.5 align-middle text-sm";

const roleStyles: Record<Role, { chip: string; dot: string }> = {
  admin: { chip: "bg-[#e3f1e9] text-primary", dot: "bg-primary" },
  editor: { chip: "bg-[#e3edf9] text-[#1f4f8a]", dot: "bg-[#1f4f8a]" },
  user: { chip: "bg-[#edf1ef] text-muted", dot: "bg-muted" },
};

const rolePowers: Record<Role, string[]> = {
  admin: [
    "จัดการคำขอเดโม และลบข้อมูลผู้ติดต่อตาม PDPA",
    "จัดการผู้ใช้และสิทธิ์",
    "ตั้งค่าเว็บไซต์",
  ],
  editor: ["ดูและอัปเดตสถานะคำขอเดโม", "มอบหมายผู้ดูแลและเพิ่มบันทึก", "ลบข้อมูลผู้ติดต่อไม่ได้"],
  user: ["ใช้งานเว็บไซต์ตามปกติ", "ไม่เห็นเมนูหลังบ้าน"],
};

function Chip({ role, children }: { role: Role; children: React.ReactNode }) {
  const style = roleStyles[role];
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[13px] ${style.chip}`}>
      <span aria-hidden="true" className={`size-1.5 rounded-full ${style.dot}`} />
      {children}
    </span>
  );
}

export default async function Page() {
  const me = await requireAdmin();
  const accounts = await listStaffAccounts();
  if (!accounts) {
    return (
      <AdminPage title="ผู้ใช้และสิทธิ์">
        <div className={`${card} flex flex-col gap-2 px-6 py-10 text-center`}>
          <p className="font-medium">โหลดรายชื่อผู้ใช้ไม่สำเร็จ</p>
          <p className="text-sm text-muted">
            ตรวจว่ารัน migration <code>20261216000000_user_roles.sql</code> ใน Supabase แล้ว จากนั้นลองรีเฟรชหน้านี้
          </p>
        </div>
      </AdminPage>
    );
  }

  return (
    <AdminPage title="ผู้ใช้และสิทธิ์" description="กำหนดว่าบัญชีไหนเข้าหลังบ้านได้ และทำอะไรได้บ้าง">
      <div role="note" className="flex items-start gap-3 rounded-[14px] bg-[#e3edf9] px-[18px] py-3.5 text-[#173d6b]">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 size-[18px] shrink-0">
          <path d="M12 8h.01M11 12h1v5h1M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z" />
        </svg>
        <p className="text-sm leading-relaxed">
          ทีมงานใช้บัญชีเดียวกับเว็บไซต์ และเข้าสู่ระบบผ่านหน้า <strong className="font-medium">/login</strong> ตามปกติ
          บัญชีที่เป็นผู้แก้ไขหรือผู้ดูแลระบบจะเห็นเมนู &quot;หลังบ้าน&quot; หลังเข้าสู่ระบบ
        </p>
      </div>

      <section className={`${card} flex flex-col gap-3.5 px-6 py-5`}>
        <div className="flex flex-col gap-0.5">
          <h2 className="text-base font-medium">ให้สิทธิ์ผู้ใช้</h2>
          <p className="text-[13px] text-muted">
            ค้นหาจากอีเมลของบัญชีที่สมัครไว้แล้ว ถ้ายังไม่มีบัญชี ให้ผู้ใช้สมัครที่หน้า /register ก่อน
          </p>
        </div>
        <GrantRoleForm />
      </section>

      <section className={`${card} overflow-hidden`}>
        <h2 className="px-5 py-[18px] text-base font-medium">
          บัญชีที่เข้าหลังบ้านได้ <span className="font-light text-muted">{accounts.length}</span>
        </h2>
        <div className="overflow-x-auto border-t border-[#e1ece6]">
          <table className="w-full min-w-[720px] border-collapse">
            <thead>
              <tr>
                <th scope="col" className={`${th} w-[38%]`}>ผู้ใช้</th>
                <th scope="col" className={`${th} w-[26%]`}>สิทธิ์</th>
                <th scope="col" className={`${th} w-[20%]`}>เข้าสู่ระบบล่าสุด</th>
                <th scope="col" className={`${th} w-[16%]`}>สถานะ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e1ece6]">
              {accounts.map((account) => {
                const name = account.full_name || account.email;
                const isMe = account.id === me.id;
                return (
                  <tr key={account.id}>
                    <th scope="row" className={`${td} text-left font-normal`}>
                      <div className="flex items-center gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#e3f1e9] text-[13px] font-medium text-primary">
                          {initials(name)}
                        </span>
                        <div className="flex min-w-0 flex-col gap-0.5">
                          <span className="truncate font-medium">
                            {name}
                            {isMe && <span className="text-xs font-normal text-muted"> (คุณ)</span>}
                          </span>
                          <span className="truncate text-[13px] text-muted">{account.email}</span>
                        </div>
                      </div>
                    </th>
                    <td className={td}>
                      {isMe ? (
                        <div className="flex flex-col">
                          <span>{roleLabels[account.role]}</span>
                          <span className="text-xs text-muted">เปลี่ยนสิทธิ์ตัวเองไม่ได้</span>
                        </div>
                      ) : (
                        <RoleSelect userId={account.id} name={name} role={account.role} />
                      )}
                    </td>
                    <td className={`${td} whitespace-nowrap text-muted`}>
                      {account.last_sign_in_at ? formatThaiDateTime(account.last_sign_in_at) : "ยังไม่เคยเข้าสู่ระบบ"}
                    </td>
                    <td className={td}>
                      {account.email_confirmed_at ? (
                        <Chip role="admin">ใช้งานอยู่</Chip>
                      ) : (
                        <span className="inline-flex whitespace-nowrap rounded-full bg-[#fbefd9] px-2.5 py-0.5 text-[13px] text-[#7a4d10]">
                          ยังไม่ยืนยันอีเมล
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-base font-medium">สิทธิ์แต่ละระดับ</h2>
        <div className="flex flex-wrap gap-3.5">
          {(["admin", "editor", "user"] as const).map((role) => (
            <div key={role} className={`${card} flex flex-[1_1_240px] flex-col items-start gap-3 px-5 py-[18px]`}>
              <Chip role={role}>{roleLabels[role]}</Chip>
              <ul className="flex flex-col gap-1.5">
                {rolePowers[role].map((power) => (
                  <li key={power} className="flex gap-2 text-sm leading-normal">
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 size-4 shrink-0 text-muted">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                    {power}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </AdminPage>
  );
}
