import type { Role } from "@/lib/auth";

export type AdminNavItem = {
  href: string;
  label: string;
  /** SVG path, drawn with a 24px stroke icon. */
  icon: string;
  /** Roles that see this item. */
  roles: readonly Role[];
};

const STAFF: readonly Role[] = ["editor", "admin"];
const ADMIN: readonly Role[] = ["admin"];

export const adminNav: AdminNavItem[] = [
  { href: "/admin/content", label: "เนื้อหาหน้าเว็บ", icon: "M4 5h16v14H4zM4 9h16M9 9v10", roles: STAFF },
  { href: "/admin/leads", label: "คำขอเดโม", icon: "M4 6h16v12H4zM4 7l8 6 8-6", roles: STAFF },
  { href: "/admin/history", label: "ประวัติการเผยแพร่", icon: "M3 12a9 9 0 1 0 3-6.7M3 4v5h5M12 8v4l3 2", roles: STAFF },
  { href: "/admin/users", label: "ผู้ใช้และสิทธิ์", icon: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21a7 7 0 0 1 14 0M17 11a3 3 0 1 0 0-6M22 20a5 5 0 0 0-4-5", roles: ADMIN },
  { href: "/admin/settings", label: "ตั้งค่าเว็บไซต์", icon: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM4 12h2M18 12h2M12 4v2M12 18v2", roles: ADMIN },
];

export const roleLabels: Record<Role, string> = {
  admin: "ผู้ดูแลระบบ",
  editor: "ผู้แก้ไข",
  user: "ผู้ใช้ทั่วไป",
};
