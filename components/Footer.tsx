import Link from "next/link";
const cols: Record<string,string[][]> = {
  Company:[["Why ScaleScribe","/why-scalescribe"],["Pricing","/pricing"],["Research","/research"],["Contact","/contact"]],
  Platform:[["Overview","/platform"],["Visibility tracking","/platform/visibility"],["Content agents","/platform/agents"],["Brand kits","/platform/brand-kits"],["Knowledge bases","/platform/knowledge-bases"],["Integrations","/platform/integrations"],["Reporting","/platform/reporting"]],
  Solutions:[["SEO teams","/solutions/seo-teams"],["Content teams","/solutions/content-teams"],["Brand marketing","/solutions/brand-marketing"],["Agencies","/solutions/agencies"],["Ecommerce","/solutions/ecommerce"],["B2B SaaS","/solutions/saas"]],
  Account:[["Sign in","/login"],["Sign up","/signup"],["Dashboard","/dashboard"]],
};
export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#12100e] px-6 pb-8 pt-16 text-[#d8d5d0] md:px-10">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 md:grid-cols-4">
        {Object.entries(cols).map(([h, ls]) => (
          <div key={h}><div className="mb-4 text-xs uppercase tracking-widest text-neutral-500">{h}</div>
            <ul className="space-y-2 text-sm">{ls.map(([l, href]) => <li key={href}><Link href={href} className="hover:text-white">{l}</Link></li>)}</ul></div>
        ))}
      </div>
      <div aria-hidden className="mt-16 select-none text-center text-[17vw] font-bold leading-none tracking-tighter text-white/5">scalescribe</div>
      <p className="mx-auto mt-6 max-w-6xl text-xs text-neutral-500">© 2026 ScaleScribe. All rights reserved.</p>
    </footer>
  );
}
