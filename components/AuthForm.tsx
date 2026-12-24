"use client";
import { useEffect, useState } from "react"; import Link from "next/link"; import { useRouter } from "next/navigation"; import { supabase, supabaseConfigured } from "@/lib/supabase";
export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const r = useRouter(); const [email,setEmail]=useState(""); const [pw,setPw]=useState(""); const [msg,setMsg]=useState(""); const [busy,setBusy]=useState(false);
  useEffect(()=>{ const s=sessionStorage.getItem("signupEmail"); if(mode==="signup"&&s) setEmail(s); },[mode]);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg("");
    if (!supabaseConfigured) return setMsg("Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.");
    setBusy(true);
    const { error, data } = mode==="signup" ? await supabase.auth.signUp({ email, password: pw }) : await supabase.auth.signInWithPassword({ email, password: pw });
    setBusy(false);
    if (error) return setMsg(error.message);
    if (mode==="signup" && !data.session) return setMsg("Check your email to confirm your account.");
    r.push("/dashboard");
  }
  async function reset() { if (!email) return setMsg("Enter your email first."); const { error } = await supabase.auth.resetPasswordForEmail(email); setMsg(error?error.message:"Password reset email sent."); }
  return (<main className="flex min-h-screen items-center justify-center px-4"><form onSubmit={submit} className="card w-full max-w-sm space-y-4 p-8">
    <Link href="/" className="font-serif text-2xl font-semibold">scalescribe</Link>
    <h1 className="font-serif text-3xl">{mode==="signup"?"Create your account":"Welcome back"}</h1>
    <input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Work email" className="w-full rounded-lg border border-line px-3 py-2.5" />
    <input required type="password" minLength={8} value={pw} onChange={e=>setPw(e.target.value)} placeholder="Password" className="w-full rounded-lg border border-line px-3 py-2.5" />
    {msg && <p className="text-sm text-red-700">{msg}</p>}
    <button disabled={busy} className="btn btn-dark w-full justify-center">{busy?"Please wait…":mode==="signup"?"Sign up":"Sign in"}</button>
    {mode==="login" && <button type="button" onClick={reset} className="text-sm underline">Forgot password?</button>}
    <p className="text-sm text-neutral-600">{mode==="signup"?<>Have an account? <Link className="underline" href="/login">Sign in</Link></>:<>New here? <Link className="underline" href="/signup">Sign up</Link></>}</p>
  </form></main>);
}
