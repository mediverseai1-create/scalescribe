"use client";
import { useState } from "react"; import { useRows, token } from "@/lib/useRows";
type Row = { id: string; name?: string; title?: string };
type T = { id: string; kind: string; input: string; output: string; created_at: string };
export default function Content() {
  const kits = useRows<Row>("brand_kits"), docs = useRows<Row>("knowledge_docs"), tasks = useRows<T>("content_tasks");
  const [kind, setKind] = useState("brief"), [input, setInput] = useState(""), [kit, setKit] = useState(""), [doc, setDoc] = useState(""), [busy, setBusy] = useState(false), [err, setErr] = useState(""), [out, setOut] = useState("");
  async function go(e: React.FormEvent) { e.preventDefault(); setBusy(true); setErr(""); setOut("");
    try { const r = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${await token()}` }, body: JSON.stringify({ kind, input, brandKitId: kit || undefined, docId: doc || undefined }) });
    const j = await r.json(); if (!r.ok) setErr(j.error); else { setOut(j.output); tasks.load(); } } catch { setErr("The task could not be completed. Please try again."); } setBusy(false); }
  const sel = "rounded-lg border border-line px-3 py-2";
  return (<div><h1 className="font-serif text-4xl">Content agents</h1>
    <form onSubmit={go} className="card mt-6 grid max-w-3xl gap-3 p-5"><div className="grid gap-3 md:grid-cols-3">
      <select value={kind} onChange={e => setKind(e.target.value)} className={sel}><option value="brief">Content brief</option><option value="draft">Article draft</option><option value="refresh">Page refresh</option><option value="faq">FAQ section</option></select>
      <select value={kit} onChange={e => setKit(e.target.value)} className={sel}><option value="">No brand kit</option>{kits.rows.map(k => <option key={k.id} value={k.id}>{k.name}</option>)}</select>
      <select value={doc} onChange={e => setDoc(e.target.value)} className={sel}><option value="">No knowledge doc</option>{docs.rows.map(k => <option key={k.id} value={k.id}>{k.title}</option>)}</select></div>
      <textarea required rows={5} value={input} onChange={e => setInput(e.target.value)} placeholder="Topic, target question, or page text to refresh" className={sel} />
      <button disabled={busy} className="btn btn-dark w-fit">{busy ? "Generating" : "Run task"}</button></form>
    {err && <p className="mt-3 text-sm text-red-700">{err}</p>}{out && <pre className="card mt-4 max-w-3xl whitespace-pre-wrap p-5 text-sm">{out}</pre>}
    <h2 className="mt-10 font-serif text-2xl">History</h2><div className="mt-3 max-w-3xl space-y-3">{tasks.rows.map(t => <details key={t.id} className="card p-4 text-sm"><summary className="cursor-pointer font-semibold">{t.kind} · {t.input.slice(0, 70)}</summary><pre className="mt-2 whitespace-pre-wrap">{t.output}</pre></details>)}</div></div>);
}
