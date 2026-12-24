"use client";
import Link from "next/link"; import { useRows } from "@/lib/useRows";
export default function Overview() {
  const t = useRows<{ id: string }>("content_tasks"), p = useRows<{ id: string; last_mentioned: boolean | null }>("tracked_prompts"), k = useRows<{ id: string }>("brand_kits"), d = useRows<{ id: string }>("knowledge_docs");
  const checked = p.rows.filter(x => x.last_mentioned !== null), hit = checked.filter(x => x.last_mentioned).length;
  const stats = [["Tasks completed", t.rows.length], ["Tracked prompts", p.rows.length], ["Mention rate", checked.length ? `${Math.round(100 * hit / checked.length)}%` : "No data"], ["Brand kits", k.rows.length], ["Knowledge docs", d.rows.length]];
  return (<div><h1 className="font-serif text-4xl">Overview</h1><div className="mt-6 grid gap-4 md:grid-cols-5">{stats.map(([l, v]) => <div key={l} className="card p-5"><div className="text-sm text-neutral-500">{l}</div><div className="mt-1 text-3xl font-semibold">{v}</div></div>)}</div>
    <p className="mt-6 text-sm text-neutral-600">Figures reflect your own data only. Start by adding a <Link className="underline" href="/dashboard/brand-kits">brand kit</Link> and a <Link className="underline" href="/dashboard/visibility">tracked prompt</Link>.</p></div>);
}
