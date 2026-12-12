import { cacheLife } from "next/cache";
import Link from "next/link";
import { companyInfo, contactChannels } from "./content";
import type { NavLink } from "./navbar";

const linkClass =
  "inline-block py-1.5 text-muted transition-colors duration-200 hover:text-foreground";

// Cached so the footer stays prerendered; refreshed daily, so it rolls over
// on its own in the new year.
async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer({ links }: { links: NavLink[] }) {
  const owner = companyInfo.name || "PTW";

  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
              P
            </span>
            <span className="text-base font-semibold tracking-tight">PTW</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            ระบบจัดการใบอนุญาตทำงาน (Permit to Work) สำหรับงานเสี่ยงในพื้นที่ปฏิบัติงาน
          </p>
          {companyInfo.address && (
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              {companyInfo.name}
              <br />
              {companyInfo.address}
            </p>
          )}
        </div>

        <nav aria-label="ลิงก์ส่วนท้าย">
          <h2 className="text-sm font-semibold">เมนู</h2>
          <ul className="mt-3 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                {/* Absolute, so the links also work from other pages */}
                <Link href={`/${link.href}`} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/login" className={linkClass}>
                เข้าสู่ระบบ
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold">ติดต่อ</h2>
          <ul className="mt-3 text-sm">
            {contactChannels.map((channel) => (
              <li key={channel.label}>
                <a href={channel.href} className={linkClass}>
                  {channel.label}: {channel.value}
                </a>
              </li>
            ))}
            <li>
              <Link href="/#contact" className={linkClass}>
                ขอเดโม
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {await currentYear()} {owner} สงวนลิขสิทธิ์
          </p>
          <Link
            href="/privacy"
            className="transition-colors duration-200 hover:text-foreground"
          >
            นโยบายความเป็นส่วนตัว
          </Link>
        </div>
      </div>
    </footer>
  );
}
