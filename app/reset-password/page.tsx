"use client";
import { useState } from "react"; import Link from "next/link"; import { useRouter } from "next/navigation"; import { supabase } from "@/lib/supabase";
export default function ResetPassword() {
  const r = useRouter(); const [pw, setPw] = useState(""), [msg, setMsg] = useState("");
  return (<main className="flex min-h-screen items-center justify-center px-4"><form className="card w-full max-w-sm space-y-4 p-8" onSubmit={async e => { e.preventDefault(); const { data } = await supabase.auth.getSession(); if (!data.session) return setMsg("This reset link is invalid or has expired. Request a new one from the sign in page."); const { error } = await supabase.auth.updateUser({ password: pw }); if (error) setMsg(error.message); else r.push("/dashboard"); }}>
    <Link href="/" className="text-2xl font-bold tracking-tighter">scalescribe</Link>
    <h1 className="font-serif text-3xl">Set a new password</h1>
    <input type="password" required minLength={8} autoComplete="new-password" aria-label="New password" value={pw} onChange={e => setPw(e.target.value)} placeholder="New password (8 characters minimum)" className="w-full rounded-lg border border-line px-3 py-2.5" />
    {msg && <p role="status" className="text-sm text-red-700">{msg}</p>}
    <button className="btn btn-dark w-full justify-center">Save password</button>
    <p className="text-sm"><Link href="/login" className="underline">Sign in</Link></p>
  </form></main>);
}
