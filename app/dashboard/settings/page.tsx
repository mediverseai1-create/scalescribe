"use client";
import { useEffect, useState } from "react"; import { supabase } from "@/lib/supabase";
export default function Settings() {
  const [email, setEmail] = useState(""), [pw, setPw] = useState(""), [msg, setMsg] = useState("");
  useEffect(() => { supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? "")); }, []);
  return (<div><h1 className="font-serif text-4xl">Settings</h1><p className="mt-4 text-sm">Account email: {email}</p>
    <form className="card mt-6 grid max-w-sm gap-3 p-5" onSubmit={async e => { e.preventDefault(); const { error } = await supabase.auth.updateUser({ password: pw }); setMsg(error ? error.message : "Password updated."); setPw(""); }}>
      <input type="password" minLength={8} required value={pw} onChange={e => setPw(e.target.value)} placeholder="New password" className="rounded-lg border border-line px-3 py-2" /><button className="btn btn-dark w-fit">Update password</button>{msg && <p className="text-sm">{msg}</p>}</form></div>);
}
