"use client";
import Link from "next/link"; import { useEffect, useState } from "react";
const links = [["Why ScaleScribe","/why-scalescribe"],["Solutions","/solutions"],["Platform","/platform"],["Pricing","/pricing"],["Guides","/research"]];
export default function Nav({ dark = false }: { dark?: boolean }) {
  const [scrolled, setScrolled] = useState(false), [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 520); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  const d = dark && !scrolled && !open;
  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-4 md:top-6">
      <nav className={`w-full max-w-[856px] rounded-2xl border px-3 py-3 backdrop-blur sm:px-4 transition-colors ${d ? "border-white/5 bg-[#14100c]/80 text-white" : "border-[#d9d6d0] bg-white/95 text-ink"}`}>
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="text-xl font-bold sm:text-2xl tracking-tighter">scalescribe</Link>
          <div className="hidden gap-6 text-sm font-medium lg:flex">{links.map(([l, h]) => <Link key={h} href={h} className="hover:opacity-60">{l}</Link>)}</div>
          <div className="flex items-center gap-2">
            <Link href="/login" className={`btn hidden sm:inline-flex ${d ? "border border-white/80" : "btn-light"}`}>Sign in</Link>
            <Link href="/signup" className="btn btn-dark">Sign up</Link>
            <button aria-label="Menu" aria-expanded={open} className="px-2 text-xl lg:hidden" onClick={() => setOpen(!open)}><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden><path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="2"/></svg></button>
          </div>
        </div>
        {open && <div className="mt-3 flex flex-col gap-2 border-t border-line pt-3 text-sm lg:hidden">{[...links, ["Sign in", "/login"]].map(([l, h]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{l}</Link>)}</div>}
      </nav>
    </header>
  );
}
