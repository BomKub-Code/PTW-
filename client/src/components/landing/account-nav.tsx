import Link from "next/link";
import { logout } from "@/app/auth/actions";
import { getCurrentUser } from "@/lib/auth";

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
