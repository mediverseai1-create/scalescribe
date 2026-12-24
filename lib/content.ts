export type Item = { slug: string; title: string; tag: string; blurb: string; points: string[] };
export const solutions: Item[] = [
 { slug:"seo-teams", title:"SEO teams", tag:"Search", blurb:"Extend your search playbook to answer engines without rebuilding your workflow.", points:["Track brand mentions and citations across engines","Find the questions where rivals are recommended instead","Refresh existing pages with answer-ready structure","Report share of recommendation next to rankings"] },
 { slug:"content-teams", title:"Content teams", tag:"Content", blurb:"Plan, draft and refresh at the pace answer engines reward.", points:["Briefs generated from real visibility gaps","Brand-kit-aware drafting agents","Review and approval flows for editors","Bulk refreshes of aging pages"] },
 { slug:"brand-marketing", title:"Brand marketing", tag:"Brand", blurb:"Make sure assistants describe your company the way you would.", points:["Monitor sentiment and positioning in AI answers","Spot inaccurate claims about your product","Align messaging across owned and earned sources","Executive-ready monthly summaries"] },
 { slug:"agencies", title:"Agencies", tag:"Agency", blurb:"Run visibility programs for many clients from one workspace.", points:["Separate workspaces and brand kits per client","White-label friendly reporting","Shared templates and playbooks","Usage tracking by client"] },
 { slug:"ecommerce", title:"Ecommerce", tag:"Retail", blurb:"Be the product shoppers hear about when they ask an assistant for advice.", points:["Category and comparison page coverage","Product data kept consistent across sources","Review and Q&A content planning","Seasonal prompt monitoring"] },
 { slug:"saas", title:"B2B SaaS", tag:"Software", blurb:"Win the shortlist stage where buyers now ask AI first.", points:["Alternatives and versus content","Integration and use-case pages","Pipeline-linked visibility reporting","Docs and changelog optimization"] },
];
export const platform: Item[] = [
 { slug:"visibility", title:"Visibility tracking", tag:"Measure", blurb:"A running picture of where and how answer engines mention you.", points:["Prompt sets across 10+ engines","Share of recommendation over time","Citation source breakdown","Competitor benchmarking"] },
 { slug:"agents", title:"Content agents", tag:"Create", blurb:"Task-focused agents that draft, edit and refresh on your terms.", points:["Briefs, drafts, rewrites and FAQs","Grounded in your knowledge bases","Human review before anything ships","Full task history"] },
 { slug:"brand-kits", title:"Brand kits", tag:"Govern", blurb:"Voice, facts and rules stored once and applied everywhere.", points:["Tone and style guides","Approved claims and banned phrases","Audience and product definitions","Per-project overrides"] },
 { slug:"knowledge-bases", title:"Knowledge bases", tag:"Ground", blurb:"Give agents the source material so output is accurate.", points:["Upload documents and URLs","Searchable and versioned","Scoped per team or project","Usage-aware retrieval"] },
 { slug:"integrations", title:"Integrations", tag:"Connect", blurb:"Publish where your team already works.", points:["CMS publishing","SEO and analytics tools","Social scheduling","Project management sync"] },
 { slug:"reporting", title:"Reporting", tag:"Prove", blurb:"Clear, shareable proof of what moved and why.", points:["Weekly and monthly reports","Exports to CSV","Plan and usage dashboards","Annotated timelines"] },
];
export const research = [
 { title:"How answer engines choose their sources", date:"Coming soon", blurb:"An analysis of which page traits correlate with being cited." },
 { title:"The anatomy of a recommended brand", date:"Coming soon", blurb:"Patterns shared by companies that assistants name first." },
 { title:"Refresh cadence and citation decay", date:"Coming soon", blurb:"How quickly stale pages fall out of AI answers." },
];
export const faqs = [
 ["What is ScaleScribe?","A workspace that tracks how AI answer engines describe your brand and helps your team create the content that improves it."],
 ["Do I need a credit card to start?","No. The Free plan only needs an email address."],
 ["Which answer engines are covered?","Coverage grows with your plan, from five engines on Starter to ten or more on Growth and above."],
 ["Can I change plans later?","Yes. Upgrade from the billing page whenever your team is ready."],
];
export const pricingFaqs = [
 ["How does pricing work?","Each plan is a monthly subscription with its own task allowance. Free costs nothing and needs no card."],
 ["What counts as a task?","One generated brief, draft, refresh or FAQ counts as one task."],
 ["How can I see my usage?","The Billing page in your dashboard shows tasks used this month against your plan limit."],
 ["When does a paid plan start?","After your payment has been confirmed on our side. Returning from checkout alone does not change your plan."],
];
