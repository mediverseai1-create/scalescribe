import Nav from "@/components/Nav"; import Footer from "@/components/Footer"; import { plans } from "@/lib/plans"; import Link from "next/link"; import { CTA } from "@/components/Sections"; import { pricingFaqs } from "@/lib/content";
export default function Pricing() {
  return (<><Nav /><main className="mx-auto max-w-[1270px] px-4 pb-24 pt-40 md:px-10">
    <div className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-neutral-500">Platform pricing</div>
    <h1 className="mx-auto max-w-2xl text-center font-serif text-5xl leading-none md:text-6xl">AI capacity that scales with revenue</h1>
    <p className="mt-4 text-center text-neutral-600">Every plan includes the full platform. Choose your monthly task volume.</p>
    <div className="mt-8 flex justify-center gap-4"><Link href="/signup" className="btn btn-dark">Create account</Link><Link href="/login" className="btn btn-light">Sign in</Link></div>
    <div className="mt-20 grid gap-6 md:grid-cols-2">{plans.map(p => (<div key={p.id} className="card flex flex-col !rounded-lg p-6">
      <h2 className="text-4xl">{p.name}</h2>
      <div className="mt-2 text-2xl font-semibold">{p.price}<span className="text-sm font-normal text-neutral-500">/month</span></div>
      <p className="mt-2 text-neutral-600">{p.blurb}</p>
      <ul className="my-6 flex-1 space-y-1 text-sm">{p.features.map(f => <li key={f} className="flex gap-2"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />{f}</li>)}</ul>
      <Link href={p.href} className={`btn justify-center py-3 ${p.id==="growth"||p.id==="scale"?"btn-dark":"btn-light"}`}>Sign up</Link>
    </div>))}</div>
    <section className="mx-auto mt-28 max-w-3xl"><h2 className="text-center font-serif text-4xl">Pricing questions</h2><div className="mt-8 space-y-3">{pricingFaqs.map(([q,a])=><details key={q} className="card p-5"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 text-neutral-600">{a}</p></details>)}</div></section></main><CTA /><Footer /></>);
}
