"use client";
import { useEffect, useState } from "react"; import Link from "next/link"; import { usePathname, useRouter } from "next/navigation"; import { supabase } from "@/lib/supabase";
const nav = [["Overview","/dashboard"],["Visibility","/dashboard/visibility"],["Content agents","/dashboard/content"],["Brand kits","/dashboard/brand-kits"],["Knowledge","/dashboard/knowledge"],["Billing","/dashboard/billing"],["Settings","/dashboard/settings"]];
export default function Layout({ children }: { children: React.ReactNode }) {
  const r = useRouter(), path = usePathname(); const [email, setEmail] = useState("");
  useEffect(() => { supabase.auth.getSession().then(({ data }) => { if (!data.session) r.replace("/login"); else setEmail(data.session.user.email ?? ""); }).catch(() => r.replace("/login")); }, [r]);
  if (!email) return <main className="p-10">Loading</main>;
  return (<div className="flex min-h-screen flex-col md:flex-row"><aside className="shrink-0 border-b border-line bg-white p-4 md:w-56 md:border-b-0 md:border-r"><Link href="/" className="text-xl font-bold tracking-tighter">scalescribe</Link>
    <nav className="mt-3 flex gap-1 overflow-x-auto whitespace-nowrap text-sm md:mt-6 md:block md:space-y-1">{nav.map(([l, h]) => <Link key={h} href={h} className={`block rounded-lg px-3 py-2 ${path === h ? "bg-brand text-white" : "hover:bg-neutral-100"}`}>{l}</Link>)}</nav></aside>
    <div className="min-w-0 flex-1"><header className="flex items-center justify-end gap-4 border-b border-line bg-white px-4 py-3 text-sm md:px-6"><span className="min-w-0 truncate text-neutral-600">{email}</span>
      <button className="btn btn-light" onClick={async () => { await supabase.auth.signOut(); r.push("/"); }}>Sign out</button></header><div className="p-4 md:p-8">{children}</div></div></div>);
}
