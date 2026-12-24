import Link from "next/link"; import type { Item } from "@/lib/content";
export function PageHero({ eyebrow, title, sub }: { eyebrow: string; title: string; sub: string }) {
  return (<section className="px-6 pb-16 pt-40 text-center"><div className="text-sm font-semibold uppercase tracking-widest text-neutral-500">{eyebrow}</div>
    <h1 className="mx-auto mt-4 max-w-3xl font-serif text-5xl leading-tight md:text-6xl">{title}</h1><p className="mx-auto mt-5 max-w-xl text-neutral-600">{sub}</p>
    <div className="mt-8 flex justify-center gap-3"><Link href="/signup" className="btn btn-dark">Sign up free →</Link><Link href="/login" className="btn btn-light">Sign in</Link></div></section>);
}
export function Grid({ items, base }: { items: Item[]; base: string }) {
  return (<div className="mx-auto grid max-w-6xl gap-5 px-6 pb-24 md:grid-cols-3">{items.map(i => (
    <Link key={i.slug} href={`${base}/${i.slug}`} className="card p-7 transition hover:-translate-y-1 hover:shadow-md"><div className="text-xs font-semibold uppercase tracking-widest text-neutral-500">{i.tag}</div>
      <h3 className="mt-2 font-serif text-2xl">{i.title}</h3><p className="mt-3 text-neutral-600">{i.blurb}</p><span className="mt-4 inline-block text-sm font-semibold">Learn more →</span></Link>))}</div>);
}
export function Detail({ item, eyebrow }: { item: Item; eyebrow: string }) {
  return (<><PageHero eyebrow={eyebrow} title={item.title} sub={item.blurb} />
    <div className="mx-auto grid max-w-4xl gap-4 px-6 pb-24 md:grid-cols-2">{item.points.map(p => <div key={p} className="card p-6">✓ {p}</div>)}</div></>);
}
export function CTA() {
  return (<section className="bg-[#06260f] px-6 py-24 text-center text-white"><h2 className="font-serif text-4xl">Start earning the recommendation</h2>
    <div className="mt-8 flex justify-center gap-3"><Link href="/signup" className="btn bg-white text-black">Sign up free →</Link><Link href="/login" className="btn border border-white/40">Sign in</Link></div></section>);
}
