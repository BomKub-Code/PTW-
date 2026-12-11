import "server-only";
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
 * call it inside a <Suspense> boundary.
 */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  if (!isSupabaseConfigured) return null;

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
}

export function isStaff(user: CurrentUser | null): boolean {
  return !!user && STAFF_ROLES.includes(user.role);
}
