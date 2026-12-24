"use client";
import { useState } from "react"; import { useRows } from "@/lib/useRows";
type F = { key: string; label: string; area?: boolean };
export default function Crud({ table, title, fields, show }: { table: string; title: string; fields: F[]; show: string[] }) {
  const { rows, err, loading, add, remove } = useRows<Record<string, string> & { id: string }>(table); const [v, setV] = useState<Record<string, string>>({});
  return (<div><h1 className="font-serif text-4xl">{title}</h1>
    <form className="card mt-6 grid max-w-2xl gap-3 p-5" onSubmit={async e => { e.preventDefault(); await add(v); setV({}); }}>
      {fields.map(f => f.area ? <textarea key={f.key} required={f.key === fields[0].key || f.key === "body"} rows={4} placeholder={f.label} value={v[f.key] ?? ""} onChange={e => setV({ ...v, [f.key]: e.target.value })} className="rounded-lg border border-line px-3 py-2" /> : <input key={f.key} required={f.key === fields[0].key} placeholder={f.label} value={v[f.key] ?? ""} onChange={e => setV({ ...v, [f.key]: e.target.value })} className="rounded-lg border border-line px-3 py-2" />)}
      <button className="btn btn-dark w-fit">Add</button></form>
    {err && <p className="mt-3 text-sm text-red-700">{err}</p>}{loading && <p className="mt-4 text-sm">Loading</p>}
    <div className="mt-6 space-y-3">{rows.map(r => <div key={r.id} className="card flex items-start justify-between gap-4 p-4"><div className="text-sm">{show.map(k => <p key={k} className={k === show[0] ? "font-semibold" : "text-neutral-600"}>{String(r[k] ?? "").slice(0, 200)}</p>)}</div><button onClick={() => remove(r.id)} className="text-sm underline">Delete</button></div>)}
      {!loading && !rows.length && <p className="text-sm text-neutral-500">No records yet. Add your first one above.</p>}</div></div>);
}
