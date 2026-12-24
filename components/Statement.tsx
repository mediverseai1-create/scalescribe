"use client";
import { useEffect, useRef, useState } from "react";
const words = "Buyers once moved through a long trail of pages you could tune one at a time. Now one AI answer can settle the choice. Earning a place in that answer is the most pressing job a brand has today.".split(" ");
export default function Statement() {
  const ref = useRef<HTMLParagraphElement>(null); const [n, setN] = useState(0);
  useEffect(() => { const f = () => { const r = ref.current!.getBoundingClientRect(); const p = (innerHeight * 0.85 - r.top) / (innerHeight * 0.55); setN(Math.round(Math.min(1, Math.max(0, p)) * words.length)); }; f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  return <p ref={ref} className="mx-auto max-w-[860px] text-3xl leading-[1.2] md:text-[40px]">{words.map((w, i) => <span key={i} className={i < n ? "text-ink" : "text-[#e4e2df]"}>{w} </span>)}</p>;
}
