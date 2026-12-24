"use client";
import { useEffect, useState } from "react"; import Link from "next/link"; import { usePathname, useRouter } from "next/navigation"; import { supabase } from "@/lib/supabase";
const nav = [["Overview","/dashboard"],["Visibility","/dashboard/visibility"],["Content agents","/dashboard/content"],["Brand kits","/dashboard/brand-kits"],["Knowledge","/dashboard/knowledge"],["Billing","/dashboard/billing"],["Settings","/dashboard/settings"]];
export default function Layout({ children }: { children: React.ReactNode }) {
  const r = useRouter(), path = usePathname(); const [email, setEmail] = useState("");
  useEffect(() => { supabase.auth.getSession().then(({ data }) => { if (!data.session) r.replace("/login"); else setEmail(data.session.user.email ?? ""); }); }, [r]);
  if (!email) return <main className="p-10">Loading…</main>;
  return (<div className="flex min-h-screen"><aside className="w-56 shrink-0 border-r border-line bg-white p-4"><Link href="/" className="font-serif text-xl font-semibold">scalescribe</Link>
    <nav className="mt-6 space-y-1 text-sm">{nav.map(([l, h]) => <Link key={h} href={h} className={`block rounded-lg px-3 py-2 ${path === h ? "bg-brand text-white" : "hover:bg-neutral-100"}`}>{l}</Link>)}</nav></aside>
    <div className="flex-1"><header className="flex items-center justify-end gap-4 border-b border-line bg-white px-6 py-3 text-sm"><span className="text-neutral-600">{email}</span>
      <button className="btn btn-light" onClick={async () => { await supabase.auth.signOut(); r.push("/"); }}>Sign out</button></header><div className="p-8">{children}</div></div></div>);
}
