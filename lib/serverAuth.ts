import { createClient, type SupabaseClient } from "@supabase/supabase-js"; import { taskLimits } from "./plans";
export async function userClient(req: Request) {
  const token = req.headers.get("authorization")?.replace("Bearer ", ""); if (!token) return null;
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { global: { headers: { Authorization: `Bearer ${token}` } } });
  const { data } = await sb.auth.getUser(token); if (!data.user) return null; return { sb, user: data.user };
}
export async function usage(sb: SupabaseClient, uid: string) {
  const { data: p } = await sb.from("profiles").select("plan").eq("id", uid).single(); const plan = (p as { plan?: string } | null)?.plan ?? "free";
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0,0,0,0);
  const { count } = await sb.from("content_tasks").select("id", { count: "exact", head: true }).gte("created_at", start.toISOString());
  return { plan, used: count ?? 0, limit: taskLimits[plan] ?? 50 };
}
