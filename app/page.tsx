import Nav from "@/components/Nav"; import Footer from "@/components/Footer"; import Statement from "@/components/Statement";
import Link from "next/link"; import EmailStart from "@/components/EmailStart"; import { faqs, research } from "@/lib/content"; import { CTA } from "@/components/Sections";
const strip = ["SEO teams","Content studios","Agencies","B2B SaaS","Online retail","Brand marketing","Publishers"];
const playbook = [
  { t:"See your share of the conversation, not only your rank", d:"Track the questions buyers ask, whether your name comes up, and what the answer says around it.", href:"/platform/visibility", rows:["Best tools for content refresh?","Which platforms track AI answers?","Alternatives for a small team"] },
  { t:"Choose the plays and channels worth your effort", d:"Turn gaps into a short, ordered list of pages to write, refresh or distribute.", href:"/why-scalescribe", rows:["Refresh comparison page","Publish integration guide","Answer pricing questions"] },
  { t:"Ship, watch the market move, and adjust", d:"Agents draft from your brand kit and sources. Your team reviews, publishes and checks again.", href:"/platform/agents", rows:["Brief ready for review","Draft grounded in 3 sources","Re-check scheduled by you"] },
  { t:"Guidance that stays close to your team", d:"Playbooks, brand rules and support in one workspace so work does not restart each quarter.", href:"/platform/brand-kits", rows:["Voice and tone rules","Approved product facts","Phrases to avoid"] },
];
export default function Home() {
  return (<><Nav dark />
    <section className="px-2 md:px-8">
      <div className="relative flex min-h-[672px] items-end justify-center overflow-hidden rounded-b-3xl bg-[url(/hero.svg)] bg-cover bg-center px-5 pb-11 pt-32 text-center text-[#fbfaf9] md:h-[88vh]">
        <div className="relative w-full">
          <Link href="/research" className="inline-block rounded-lg bg-white/10 px-4 py-2 text-sm">What’s next for AI search in 2027 →</Link>
          <h1 className="mx-auto mt-7 max-w-3xl font-serif text-5xl leading-none md:text-[67px]">Become the name<br className="hidden md:block" /> AI answers reach for</h1>
          <p className="mx-auto mt-5 max-w-md">ScaleScribe shows how answer engines describe you, then helps your team publish the work that earns their trust.</p>
          <EmailStart />
          <p className="mt-3 text-sm text-white/70">Already with us? <Link href="/login" className="underline">Sign in</Link></p>
        </div>
      </div>
    </section>
    <div className="marquee py-12 text-2xl font-semibold text-neutral-400" aria-label="Built for"><div>{[...strip,...strip].map((s,i)=><span key={i} aria-hidden={i>=strip.length}>{s}</span>)}</div></div>
    <section className="px-6 py-28 text-center"><Statement /><Link href="/why-scalescribe" className="btn btn-light mt-8">Why ScaleScribe</Link></section>
    <section id="platform" className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="mx-auto max-w-2xl text-center font-serif text-4xl md:text-5xl">Marketing has a new chapter, and it needs new plays</h2>
      <div className="mt-20 space-y-24">{playbook.map((p,i)=>(<div key={p.t} className="grid items-center gap-10 md:grid-cols-2">
        <div className={i%2?"md:order-2":""}><div className="text-sm text-neutral-500">0{i+1}</div><h3 className="mt-2 font-serif text-3xl leading-tight">{p.t}</h3><p className="mt-4 text-neutral-600">{p.d}</p><Link href={p.href} className="btn btn-light mt-6">Explore →</Link></div>
        <div className="rounded-2xl bg-gradient-to-br from-[#e6efe4] to-[#f3ece0] p-6 md:p-10"><div className="card space-y-3 p-5 shadow-xl"><div className="text-xs uppercase tracking-widest text-neutral-400">Illustrative example</div>{p.rows.map(r=><div key={r} className="flex items-center gap-3 rounded-lg border border-line p-3 text-sm"><span className="h-2 w-2 rounded-full bg-brand" />{r}</div>)}</div></div>
      </div>))}</div>
    </section>
    <section id="research" className="px-6 py-24"><div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
      <div aria-hidden className="grid h-[420px] grid-cols-2 gap-4 overflow-hidden rounded-xl bg-[#e8ecea] p-5 pb-0">{[[80,62,45,30],[40,74,55,90]].map((bars,i)=><div key={i} className="rounded-t-lg bg-white p-4"><div className="text-xs text-neutral-400">Illustrative chart</div><div className="mt-8 flex h-64 items-end gap-3">{bars.map((h,j)=><span key={j} className="flex-1 rounded-t bg-brand" style={{height:`${h}%`,opacity:1-j*0.2}} />)}</div></div>)}</div>
      <div><h2 className="font-serif text-4xl">Research to shape your next move</h2><p className="mt-3 text-neutral-600">Studies we are preparing from platform data.</p>
        <div className="mt-8 space-y-6">{research.map(r=><Link key={r.title} href="/research" className="block border-l-4 border-line pl-5 transition hover:border-brand"><h3 className="text-xl">{r.title}</h3><p className="mt-1 text-sm text-neutral-600">{r.blurb}</p><span className="text-xs text-neutral-500">{r.date}</span></Link>)}</div></div>
    </div></section>
    <section id="solutions" className="mx-auto max-w-6xl px-6 py-24"><h2 className="max-w-2xl font-serif text-4xl">The partner behind your AI search program</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-3">{[["Systems","Brand kits, knowledge bases and repeatable agent tasks.","/platform"],["Strategy","A clear order of work based on where you are missing.","/why-scalescribe"],["Channels","Plan for owned pages, earned mentions and community answers.","/solutions"]].map(([t,d,h])=><Link key={t} href={h} className="card p-8 transition hover:-translate-y-1"><h3 className="font-serif text-3xl">{t}</h3><p className="mt-3 text-neutral-600">{d}</p><span className="mt-6 inline-block text-sm font-semibold">Learn more →</span></Link>)}</div></section>
    <section className="mx-auto max-w-3xl px-6 pb-24"><h2 className="text-center font-serif text-4xl">Frequently asked</h2><div className="mt-8 space-y-3">{faqs.map(([q,a])=><details key={q} className="card p-5"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 text-neutral-600">{a}</p></details>)}</div></section>
    <CTA /><Footer /></>);
}
