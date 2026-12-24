"use client";
import { useEffect, useState } from "react"; import Link from "next/link"; import { supabase } from "@/lib/supabase"; import { plans, taskLimits } from "@/lib/plans";
export default function Billing() {
  const [plan, setPlan] = useState("free"), [used, setUsed] = useState(0);
  useEffect(() => { (async () => { const { data: p } = await supabase.from("profiles").select("plan").single(); if (p) setPlan(p.plan);
    const s = new Date(); s.setUTCDate(1); s.setUTCHours(0, 0, 0, 0); const { count } = await supabase.from("content_tasks").select("id", { count: "exact", head: true }).gte("created_at", s.toISOString()); setUsed(count ?? 0); })(); }, []);
  const limit = taskLimits[plan] ?? 50;
  return (<div><h1 className="font-serif text-4xl">Billing</h1><div className="card mt-6 max-w-xl p-5"><div className="text-sm text-neutral-500">Current plan</div><div className="text-2xl font-semibold capitalize">{plan}</div>
    <div className="mt-3 text-sm">Tasks this month: {used} / {limit.toLocaleString()}</div><div className="mt-2 h-2 rounded bg-neutral-200"><div className="h-2 rounded bg-brand" style={{ width: `${Math.min(100, 100 * used / limit)}%` }} /></div></div>
    <p className="mt-4 max-w-xl text-sm text-neutral-600">After you pay, your plan is activated once the payment is confirmed on our side. Returning from checkout does not upgrade the account by itself.</p>
    <div className="mt-6 grid max-w-4xl gap-4 md:grid-cols-3">{plans.filter(p => p.id !== "free").map(p => <div key={p.id} className="card p-5"><div className="font-serif text-2xl">{p.name}</div><div className="font-semibold">{p.price}/mo</div><Link href={p.href} className="btn btn-dark mt-3">{plan === p.id ? "Current plan" : "Upgrade"} →</Link></div>)}</div></div>);
}
