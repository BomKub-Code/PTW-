"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/app/auth/actions";
import type { CurrentUser } from "@/lib/auth";
import { adminNav, roleLabels } from "./nav-items";

function Icon({ d, className = "size-[18px]" }: { d: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
      <path d={d} />
    </svg>
  );
}

function initials(name: string) {
  // Thai leading vowels come before the consonant they belong to; skip them.
  return Array.from(name.trim().replace(/^[เแโใไ]/, "")).slice(0, 2).join("") || "?";
}

type AdminSidebarProps = {
  user: CurrentUser;
  /** Counts shown beside menu items, keyed by href. */
  badges?: Record<string, number>;
};

export function AdminSidebar({ user, badges = {} }: AdminSidebarProps) {
  const pathname = usePathname();
  const items = adminNav.filter((item) => item.roles.includes(user.role));

  return (
    <aside className="flex flex-col gap-5 bg-foreground px-4 py-4 text-white lg:sticky lg:top-0 lg:h-dvh lg:w-64 lg:shrink-0 lg:gap-7 lg:py-5">
      <div className="flex items-center justify-between gap-3 px-1.5">
        <Link href="/admin" className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-xs font-semibold">P</span>
          <span className="flex flex-col leading-tight">
            <span className="text-[15px] font-semibold">PTW Admin</span>
            <span className="text-xs text-[#9fbfae]">จัดการเว็บไซต์</span>
          </span>
        </Link>
        <Link href="/" className="text-sm text-border transition-colors duration-200 hover:text-white lg:hidden">
          ดูเว็บไซต์
        </Link>
      </div>

      {/* A scrolling row on small screens, a column beside the content on large ones */}
      <nav aria-label="เมนูผู้ดูแล" className="-mx-4 overflow-x-auto px-4 lg:mx-0 lg:px-0">
        <ul className="flex gap-1 lg:flex-col">
          {items.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href} className="shrink-0">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-11 items-center gap-3 whitespace-nowrap rounded-[10px] px-3.5 text-[15px] transition-colors duration-200 ${
                    active ? "bg-white/12 font-medium text-white" : "text-border hover:bg-white/6 hover:text-white"
                  }`}
                >
                  <Icon d={item.icon} />
                  {item.label}
                  {!!badges[item.href] && (
                    <span className="ml-auto flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-[#e9a23b] px-[7px] text-xs font-semibold text-foreground">
                      {badges[item.href]}
                      <span className="sr-only"> รายการใหม่</span>
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <Link
        href="/"
        className="hidden h-11 items-center gap-3 rounded-[10px] border border-white/16 px-3.5 text-sm text-border transition-colors duration-200 hover:text-white lg:flex"
      >
        <Icon d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" />
        ดูเว็บไซต์
      </Link>

      <div className="hidden items-center gap-2.5 border-t border-white/12 px-1.5 pt-3 lg:mt-auto lg:flex">
        <span className="flex size-[34px] shrink-0 items-center justify-center rounded-full bg-border text-[13px] font-semibold text-foreground">
          {initials(user.name)}
        </span>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm" title={user.email}>{user.name}</span>
          <span className="text-xs text-[#9fbfae]">{roleLabels[user.role]}</span>
        </div>
        <form action={logout} className="ml-auto">
          <button
            type="submit"
            aria-label="ออกจากระบบ"
            title="ออกจากระบบ"
            className="flex size-9 items-center justify-center rounded-lg text-border transition-colors duration-200 hover:bg-white/6 hover:text-white"
          >
            <Icon d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10" />
          </button>
        </form>
      </div>
    </aside>
  );
}
