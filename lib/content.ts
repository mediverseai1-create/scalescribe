export type Item = { slug: string; title: string; tag: string; blurb: string; points: string[] };
export const solutions: Item[] = [
 { slug:"seo-teams", title:"SEO teams", tag:"Search", blurb:"Protect pipeline from search as buyers move to AI answers. ScaleScribe checks your priority questions and drafts the pages that close the gaps.", points:["AI checks whether your brand is named for each priority question","Mention rate across every tracked prompt","AI-written briefs for the questions you are missing from","AI page refreshes that keep your facts intact"] },
 { slug:"content-teams", title:"Content teams", tag:"Content", blurb:"Cut the time from gap to draft. Content agents write from your brand rules and source material, and your editors decide what ships.", points:["Briefs, drafts, refreshes and FAQ sections generated on demand","Output grounded in the brand kit you select","Source documents supplied from your knowledge base","A saved history of every task"] },
 { slug:"brand-marketing", title:"Brand marketing", tag:"Brand", blurb:"Know what AI says when your market asks, and publish the facts that correct it.", points:["Read the full AI answer behind every visibility check","Store approved claims and banned phrases in brand kits","Generate on-brand FAQ sections for common buyer questions","Track whether your name appears after you publish"] },
 { slug:"agencies", title:"Agencies", tag:"Agency", blurb:"Raise delivery capacity without adding headcount. Keep a brand kit for every client and apply it to each task.", points:["A separate brand kit for each client","Client source documents in one knowledge base","Tracked prompts labeled with the client brand","Task volume that scales with your plan"] },
 { slug:"ecommerce", title:"Ecommerce", tag:"Retail", blurb:"Compete for the product recommendation. Find where AI leaves your brand out of category questions and produce the content that answers them.", points:["Checks for category and comparison questions","AI-drafted buying guides and FAQ sections","Product facts enforced through brand kits","Refreshes for aging category pages"] },
 { slug:"saas", title:"B2B SaaS", tag:"Software", blurb:"Win the shortlist before the first sales call. Measure whether AI names you and ship the comparison and use-case content buyers ask about.", points:["Checks for alternative and versus questions","AI briefs for integration and use-case pages","Drafts grounded in your product documentation","A mention rate your leadership can follow"] },
];
export const platform: Item[] = [
 { slug:"visibility", title:"Visibility tracking", tag:"Analyze", blurb:"ScaleScribe asks Google Gemini your buyers' questions and records whether the answer names your brand.", points:["Track any question and brand name","Run a fresh check on demand","Read the full answer behind each result","See your mention rate on the dashboard"] },
 { slug:"agents", title:"Content agents", tag:"Automate", blurb:"AI agents that turn a topic or an existing page into publishable work in minutes.", points:["Content briefs with target questions and outlines","Complete article drafts","Page refreshes structured for AI answers","Concise, factual FAQ sections"] },
 { slug:"brand-kits", title:"Brand kits", tag:"Govern", blurb:"Set your voice, facts and limits once. The AI applies them to any task you choose.", points:["Voice and tone rules","Approved facts","Phrases to avoid","One kit for each brand or client"] },
 { slug:"knowledge-bases", title:"Knowledge base", tag:"Ground", blurb:"Give the AI your source material so drafts rest on your facts, not guesswork.", points:["Store source text by title","Select a document for any task","Remove outdated material at any time","Private to your account"] },
];
export const research = [
 { title:"Choose the questions that carry revenue", blurb:"Start with the comparisons and alternatives your buyers ask before a purchase. Track those first, using the wording your sales team hears." },
 { title:"Publish facts an AI can quote", blurb:"State what your product does, who it serves and how it differs in short, direct sentences. Keep those facts identical across your pages." },
 { title:"Re-check after every release", blurb:"Publish, run the visibility check again and compare the answers. Treat each result as a snapshot and look for movement over several checks." },
];
export const faqs = [
 ["What is ScaleScribe?","An AI platform that checks whether AI answers name your brand and produces the briefs, drafts, refreshes and FAQ sections that close the gaps."],
 ["Which AI model does it use?","Google Gemini powers both visibility checks and content agents."],
 ["Do I need a credit card to start?","No. The Free plan only needs a work email address."],
 ["Who is it built for?","Marketing, SEO and content teams at businesses and agencies."],
];
export const pricingFaqs = [
 ["How does pricing work?","Each plan is a monthly subscription with its own task allowance. Every plan includes the same platform features."],
 ["What counts as a task?","One generated brief, draft, refresh or FAQ section counts as one task."],
 ["How can I see my usage?","The Billing page in your dashboard shows tasks used this month against your plan limit."],
 ["When does a paid plan start?","After your payment is confirmed on our side. Returning from checkout alone does not change your plan."],
];
