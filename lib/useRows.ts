"use client";
import { useCallback, useEffect, useState } from "react"; import { supabase } from "./supabase";
export function useRows<T extends { id: string }>(table: string) {
  const [rows, setRows] = useState<T[]>([]); const [err, setErr] = useState(""); const [loading, setLoading] = useState(true);
  const load = useCallback(async () => { const { data, error } = await supabase.from(table).select("*").order("created_at", { ascending: false }); if (error) setErr(error.message); else setRows(data as T[]); setLoading(false); }, [table]);
  useEffect(() => { load(); }, [load]);
  const add = async (v: object) => { const { error } = await supabase.from(table).insert(v); if (error) setErr(error.message); else await load(); };
  const remove = async (id: string) => { const { error } = await supabase.from(table).delete().eq("id", id); if (error) setErr(error.message); else await load(); };
  return { rows, err, loading, add, remove, load };
}
export async function token() { return (await supabase.auth.getSession()).data.session?.access_token ?? ""; }
