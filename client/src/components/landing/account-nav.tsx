import Link from "next/link";
import { logout } from "@/app/auth/actions";
import { getCurrentUser, isStaff } from "@/lib/auth";

export const loginLinkClass =
  "hidden h-9 items-center px-3 text-sm text-muted transition-colors duration-200 hover:text-foreground sm:inline-flex";

export function LoginLink() {
  return (
    <Link href="/login" className={loginLinkClass}>
      เข้าสู่ระบบ
    </Link>
  );
}

/** Login link, or the signed-in user's name and a logout button. Reads the session, so render it inside <Suspense>. */
export async function AccountNav() {
  const user = await getCurrentUser();
  if (!user) return <LoginLink />;

  return (
    <div className="hidden items-center gap-1 sm:flex">
      {isStaff(user) && (
        <Link
          href="/admin"
          className="inline-flex h-9 items-center rounded-full border border-border px-3.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-primary hover:text-primary"
        >
          หลังบ้าน
        </Link>
      )}
      <span className="max-w-40 truncate px-2 text-sm text-muted" title={user.email}>
        {user.name}
      </span>
      <form action={logout}>
        <button
          type="submit"
          className="inline-flex h-9 items-center px-3 text-sm text-muted transition-colors duration-200 hover:text-foreground"
        >
          ออกจากระบบ
        </button>
      </form>
    </div>
  );
}

const mobileLinkClass =
  "block py-3 text-base font-medium text-primary";

/** Account links at the bottom of the mobile menu. Render inside <Suspense>. */
export async function MobileAccount() {
  const user = await getCurrentUser();
  if (!user) return <MobileLoginLink />;

  return (
    <div className="flex flex-col">
      <p className="truncate pt-3 text-sm text-muted">{user.name}</p>
      {isStaff(user) && (
        <Link href="/admin" className={mobileLinkClass}>
          หลังบ้าน
        </Link>
      )}
      <form action={logout}>
        <button type="submit" className="w-full py-3 text-left text-base text-muted">
          ออกจากระบบ
        </button>
      </form>
    </div>
  );
}

export function MobileLoginLink() {
  return (
    <Link href="/login" className={mobileLinkClass}>
      เข้าสู่ระบบ
    </Link>
  );
}
