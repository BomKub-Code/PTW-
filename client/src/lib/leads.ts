import "server-only";
import { createClient } from "./supabase/server";
import { isLeadStatus, type LeadStatus } from "./leads-shared";

export type Lead = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  company_size: string;
  message: string;
  status: LeadStatus;
  assigned_to: string | null;
  demo_at: string | null;
  created_at: string;
};

export type LeadNote = {
  id: string;
  kind: "note" | "event";
  body: string;
  created_at: string;
  author: { full_name: string; email: string } | null;
};

export type StaffMember = { id: string; full_name: string; email: string };

const LEAD_COLUMNS =
  "id, name, company, email, phone, company_size, message, status, assigned_to, demo_at, created_at";

/** Requests for the list, newest first, filtered by status and a search term. */
export async function listLeads(filter: { status?: string; q?: string }) {
  const supabase = await createClient();
  let query = supabase.from("demo_requests").select(LEAD_COLUMNS).order("created_at", { ascending: false }).limit(200);

  if (isLeadStatus(filter.status)) query = query.eq("status", filter.status);

  const q = filter.q?.trim();
  if (q) {
    // Strip characters that would break PostgREST's or() syntax.
    const term = q.replace(/[,()*%]/g, " ").trim();
    if (term) query = query.or(`name.ilike.*${term}*,company.ilike.*${term}*,email.ilike.*${term}*`);
  }

  const { data, error } = await query;
  if (error) throw new Error(`Could not load demo requests: ${error.message}`);
  return (data ?? []) as Lead[];
}

/** How many requests are in each status, for the filter chips and stats. */
export async function countLeadsByStatus(): Promise<Record<LeadStatus | "all", number>> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("demo_requests").select("status");
  if (error) throw new Error(`Could not count demo requests: ${error.message}`);

  const counts = { all: 0, new: 0, contacted: 0, demo_scheduled: 0, not_interested: 0 };
  for (const row of data ?? []) {
    counts.all++;
    if (isLeadStatus(row.status)) counts[row.status]++;
  }
  return counts;
}

export async function countNewLeads(): Promise<number> {
  const supabase = await createClient();
  const { count } = await supabase
    .from("demo_requests")
    .select("id", { count: "exact", head: true })
    .eq("status", "new");
  return count ?? 0;
}

export async function getLead(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase.from("demo_requests").select(LEAD_COLUMNS).eq("id", id).maybeSingle();
  if (error) throw new Error(`Could not load demo request: ${error.message}`);
  return data as Lead | null;
}

export async function listLeadNotes(requestId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("demo_request_notes")
    .select("id, kind, body, created_at, author:profiles(full_name, email)")
    .eq("request_id", requestId)
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Could not load notes: ${error.message}`);
  return (data ?? []) as unknown as LeadNote[];
}

export async function listStaff() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, email")
    .in("role", ["editor", "admin"])
    .order("full_name");
  if (error) throw new Error(`Could not load staff: ${error.message}`);
  return (data ?? []) as StaffMember[];
}
