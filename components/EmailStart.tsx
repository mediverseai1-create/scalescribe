"use client";
import { useRouter } from "next/navigation";
export default function EmailStart() {
  const r = useRouter();
  return (<form onSubmit={e => { e.preventDefault(); sessionStorage.setItem("signupEmail", new FormData(e.currentTarget).get("email") as string); r.push("/signup"); }} className="mx-auto mt-6 flex max-w-[480px] flex-col gap-2 rounded-xl border border-white/10 bg-[#1f1d1b] p-2 sm:flex-row">
    <input name="email" type="email" required aria-label="Work email" placeholder="Your work email *" className="min-w-0 flex-1 bg-transparent px-3 py-2 outline-none" />
    <button className="btn btn-dark justify-center">Sign up free →</button></form>);
}
