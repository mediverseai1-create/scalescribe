"use client";
import { useState } from "react"; import { useRows, token } from "@/lib/useRows";
type P = { id: string; prompt: string; brand: string; last_mentioned: boolean | null; last_answer: string | null; last_checked: string | null };
export default function Visibility() {
  const { rows, err, add, remove, load } = useRows<P>("tracked_prompts"); const [prompt, setPrompt] = useState(""), [brand, setBrand] = useState(""); const [busy, setBusy] = useState(""), [msg, setMsg] = useState("");
  async function run(id: string) { setBusy(id); setMsg(""); try { const r = await fetch("/api/check", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${await token()}` }, body: JSON.stringify({ id }) }); const j = await r.json(); if (!r.ok) setMsg(j.error); await load(); } catch { setMsg("The check could not be completed. Please try again."); } setBusy(""); }
  return (<div><h1 className="font-serif text-4xl">Visibility</h1><p className="mt-2 max-w-2xl text-sm text-neutral-600">Each check asks Gemini your prompt and records whether your brand name appears in the answer. Each result is a point-in-time reading from one AI model.</p>
    <form className="card mt-6 grid max-w-2xl gap-3 p-5" onSubmit={async e => { e.preventDefault(); await add({ prompt, brand }); setPrompt(""); }}>
      <input required value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Prompt, e.g. Best CRM for small agencies?" className="rounded-lg border border-line px-3 py-2" />
      <input required value={brand} onChange={e => setBrand(e.target.value)} placeholder="Your brand name" className="rounded-lg border border-line px-3 py-2" /><button className="btn btn-dark w-fit">Track prompt</button></form>
    {(err || msg) && <p className="mt-3 text-sm text-red-700">{err || msg}</p>}
    <div className="mt-6 space-y-3">{rows.map(r => <div key={r.id} className="card p-4"><div className="flex items-center justify-between gap-3"><div><p className="font-semibold">{r.prompt}</p><p className="text-sm text-neutral-600">Brand: {r.brand} · {r.last_checked ? `${r.last_mentioned ? "Mentioned" : "Not mentioned"} (${new Date(r.last_checked).toLocaleDateString()})` : "Not checked yet"}</p></div>
      <div className="flex gap-3"><button disabled={busy === r.id} onClick={() => run(r.id)} className="btn btn-light">{busy === r.id ? "Checking" : "Run check"}</button><button onClick={() => remove(r.id)} className="text-sm underline">Delete</button></div></div>
      {r.last_answer && <details className="mt-3 text-sm"><summary className="cursor-pointer">Latest answer</summary><p className="mt-2 whitespace-pre-wrap text-neutral-700">{r.last_answer}</p></details>}</div>)}</div></div>);
}
