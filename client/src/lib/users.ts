import "server-only";
import type { Role } from "./auth";
import { createClient } from "./supabase/server";

export type StaffAccount = {
  id: string;
  email: string;
  full_name: string;
  role: Role;
  last_sign_in_at: string | null;
  email_confirmed_at: string | null;
};

/**
 * Editors and admins with their last sign-in. Admins only (checked in the
 * database). Null when the list cannot load, such as before the migration runs.
 */
export async function listStaffAccounts(): Promise<StaffAccount[] | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("admin_list_staff");
  if (error) {
    console.error("Could not load staff accounts:", error.message);
    return null;
  }
  return (data ?? []) as StaffAccount[];
}
