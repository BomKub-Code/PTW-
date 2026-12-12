import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { isSupabaseConfigured } from "./supabase/config";
import { createClient } from "./supabase/server";

export type Role = "user" | "editor" | "admin";

export type CurrentUser = {
  id: string;
  email: string;
  name: string;
  role: Role;
};

/** Roles that may open the admin panel. */
export const STAFF_ROLES: readonly Role[] = ["editor", "admin"];

/**
 * The signed-in user with their role, or null. Reads the session cookie, so
 * call it inside a <Suspense> boundary. Cached per request, so the navbar,
 * mobile menu and page can all call it and Supabase is asked only once.
 */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  if (!isSupabaseConfigured) return null;

  // Supabase checks token expiry with Date.now(). Wait for a real request so
  // Next.js never runs that during prerendering or prefetching.
  await connection();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  return {
    id: user.id,
    email: user.email ?? "",
    name: profile?.full_name || user.email || "",
    role: (profile?.role as Role | undefined) ?? "user",
  };
});

export function isStaff(user: CurrentUser | null): boolean {
  return !!user && STAFF_ROLES.includes(user.role);
}

/**
 * The signed-in editor or admin. Sends anyone else away: to /login when
 * signed out, to the home page when signed in without admin access.
 */
export async function requireStaff(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (!isStaff(user)) redirect("/");
  return user;
}

/** Like requireStaff, but for admin-only pages; editors go to the panel home. */
export async function requireAdmin(): Promise<CurrentUser> {
  const user = await requireStaff();
  if (user.role !== "admin") redirect("/admin");
  return user;
}

/** Where to land after logging in. */
export function homeFor(role: Role): string {
  return STAFF_ROLES.includes(role) ? "/admin" : "/";
}
