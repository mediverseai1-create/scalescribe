"use client";
import { useEffect, useState } from "react"; import Link from "next/link"; import { useRouter } from "next/navigation"; import { supabase, supabaseConfigured } from "@/lib/supabase";
const field = "w-full rounded-lg border border-line px-3 py-2.5";
const unavailable = "The service is temporarily unavailable. Please try again shortly.";
export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const r = useRouter(); const [email,setEmail]=useState(""); const [pw,setPw]=useState(""); const [msg,setMsg]=useState(""); const [ok,setOk]=useState(false); const [busy,setBusy]=useState(false);
  useEffect(() => {
    const saved = sessionStorage.getItem("signupEmail"); if (mode === "signup" && saved) setEmail(saved);
    const err = new URLSearchParams(location.hash.slice(1)).get("error_description"); if (err) setMsg(err);
    // Covers returning users and confirmation links, which land here with a new session.
    const { data } = supabase.auth.onAuthStateChange((_e, session) => { if (session) r.replace("/dashboard"); });
    return () => data.subscription.unsubscribe();
  }, [mode, r]);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg(""); setOk(false);
    if (!supabaseConfigured) return setMsg(unavailable);
    setBusy(true);
    try {
      const { error, data } = mode === "signup"
        ? await supabase.auth.signUp({ email, password: pw, options: { emailRedirectTo: `${location.origin}/login` } })
        : await supabase.auth.signInWithPassword({ email, password: pw });
      if (error) setMsg(error.message);
      else if (data.session) r.push("/dashboard");
      else { setOk(true); setMsg("Check your email to confirm your account."); }
    } catch { setMsg(unavailable); }
    setBusy(false);
  }
  async function reset() {
    setOk(false); if (!email) return setMsg("Enter your email first.");
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/reset-password` });
    setOk(!error); setMsg(error ? error.message : "Password reset email sent.");
  }
  return (<main className="flex min-h-screen items-center justify-center px-4"><form onSubmit={submit} className="card w-full max-w-sm space-y-4 p-8">
    <Link href="/" className="text-2xl font-bold tracking-tighter">scalescribe</Link>
    <h1 className="font-serif text-3xl">{mode === "signup" ? "Create your account" : "Sign in to ScaleScribe"}</h1>
    <input required type="email" autoComplete="email" aria-label="Work email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Work email" className={field} />
    <input required type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} aria-label="Password" minLength={8} value={pw} onChange={e=>setPw(e.target.value)} placeholder={mode === "signup" ? "Password (8 characters minimum)" : "Password"} className={field} />
    {msg && <p role="status" className={`text-sm ${ok ? "text-brand" : "text-red-700"}`}>{msg}</p>}
    <button disabled={busy} className="btn btn-dark w-full justify-center">{busy ? "Please wait" : mode === "signup" ? "Create account" : "Sign in"}</button>
    {mode === "login" && <button type="button" onClick={reset} className="text-sm underline">Forgot password?</button>}
    <p className="text-sm text-neutral-600">{mode === "signup" ? <>Already have an account? <Link className="underline" href="/login">Sign in</Link></> : <>New to ScaleScribe? <Link className="underline" href="/signup">Sign up</Link></>}</p>
  </form></main>);
}
