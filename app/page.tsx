import Nav from "@/components/Nav"; import Footer from "@/components/Footer"; import Statement from "@/components/Statement";
import Link from "next/link"; import EmailStart from "@/components/EmailStart"; import { faqs, research } from "@/lib/content"; import { CTA } from "@/components/Sections";
const strip = ["SEO teams","Content teams","Agencies","B2B SaaS","Ecommerce","Brand marketing"];
const playbook = [
  { t:"AI analyzes where you are losing the recommendation", d:"Gemini answers your buyers' questions, and ScaleScribe records whether your brand is named so revenue risk is visible early.", href:"/platform/visibility", rows:["Best tools for content refresh?","Which platforms track AI answers?","Top alternatives for a lean team"] },
  { t:"Decide from evidence, not opinion", d:"Read the full answer behind every check and put your effort into the questions where your brand is absent.", href:"/platform/visibility", rows:["Comparison question: brand missing","Integration question: brand named","Pricing question: brand missing"] },
  { t:"AI agents automate the production work", d:"Turn a gap into a brief, draft, refresh or FAQ section in minutes, and keep your team on review and approval.", href:"/platform/agents", rows:["Content brief generated","Article draft generated","FAQ section generated"] },
  { t:"Protect the brand at volume", d:"Brand kits and source documents steer each task, lowering the risk of off-message or unsupported claims.", href:"/platform/brand-kits", rows:["Voice and tone rules","Approved product facts","Phrases to avoid"] },
];
export default function Home() {
  return (<><Nav dark />
    <section className="px-2 md:px-8">
      <div className="relative flex min-h-[672px] items-end justify-center overflow-hidden rounded-b-3xl bg-[url(/hero.svg)] bg-cover bg-center px-5 pb-11 pt-32 text-center text-[#fbfaf9] md:h-[88vh]">
        <div className="relative w-full">
          <Link href="/research" className="inline-block rounded-lg bg-white/10 px-4 py-2 text-sm">Field guides: how to earn AI recommendations →</Link>
          <h1 className="mx-auto mt-7 max-w-3xl font-serif text-5xl leading-none md:text-[67px]">The AI platform that<br className="hidden md:block" /> wins AI recommendations</h1>
          <p className="mx-auto mt-5 max-w-md">ScaleScribe analyzes what AI tells your buyers, pinpoints where your brand is missing and automates the content that closes the gap.</p>
          <EmailStart />
          <p className="mt-3 text-sm text-white/70">Already have an account? <Link href="/login" className="underline">Sign in</Link></p>
        </div>
      </div>
    </section>
    <div className="marquee py-12 text-2xl font-semibold text-neutral-400" aria-label="Built for"><div>{[...strip,...strip].map((s,i)=><span key={i} aria-hidden={i>=strip.length}>{s}</span>)}</div></div>
    <section className="px-6 py-28 text-center"><Statement /><Link href="/signup" className="btn btn-dark mt-8">Create account</Link></section>
    <section id="platform" className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="mx-auto max-w-2xl text-center font-serif text-4xl md:text-5xl">AI now shapes the B2B shortlist. Run on a system built for it.</h2>
      <div className="mt-20 space-y-24">{playbook.map((p,i)=>(<div key={p.t} className="grid items-center gap-10 md:grid-cols-2">
        <div className={i%2?"md:order-2":""}><div className="text-sm text-neutral-500">0{i+1}</div><h3 className="mt-2 font-serif text-3xl leading-tight">{p.t}</h3><p className="mt-4 text-neutral-600">{p.d}</p><Link href="/signup" className="btn btn-light mt-6">Sign up</Link></div>
        <div className="rounded-2xl bg-gradient-to-br from-[#e6efe4] to-[#f3ece0] p-6 md:p-10"><div className="card space-y-3 p-5 shadow-xl"><div className="text-xs uppercase tracking-widest text-neutral-400">Sample view</div>{p.rows.map(r=><div key={r} className="flex items-center gap-3 rounded-lg border border-line p-3 text-sm"><span className="h-2 w-2 rounded-full bg-brand" />{r}</div>)}</div></div>
      </div>))}</div>
    </section>
    <section id="research" className="px-6 py-24"><div className="mx-auto max-w-6xl"><h2 className="font-serif text-4xl">Field guides for revenue teams</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-3">{research.map(r=><Link key={r.title} href="/research" className="card p-6"><h3 className="text-xl">{r.title}</h3><p className="mt-3 text-sm text-neutral-600">{r.blurb}</p></Link>)}</div></div></section>
    <section id="solutions" className="mx-auto max-w-6xl px-6 py-24"><h2 className="max-w-2xl font-serif text-4xl">One AI system from gap to published answer</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-3">{[["Analyze","AI checks your priority questions and shows where your brand is absent.","/platform/visibility"],["Automate","Content agents produce briefs, drafts, refreshes and FAQ sections.","/platform/agents"],["Govern","Brand kits and your knowledge base keep output accurate and on message.","/platform/brand-kits"]].map(([t,d,h])=><Link key={t} href={h} className="card p-8 transition hover:-translate-y-1"><h3 className="font-serif text-3xl">{t}</h3><p className="mt-3 text-neutral-600">{d}</p></Link>)}</div></section>
    <section className="mx-auto max-w-3xl px-6 pb-24"><h2 className="text-center font-serif text-4xl">Frequently asked</h2><div className="mt-8 space-y-3">{faqs.map(([q,a])=><details key={q} className="card p-5"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 text-neutral-600">{a}</p></details>)}</div></section>
    <CTA /><Footer /></>);
}
