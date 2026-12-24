export const plans = [
  { id:"free", name:"Free", price:"$0", blurb:"Try the workspace on a single project.", href:"/signup", features:["1 brand kit","50 tasks / month","Visibility snapshot","Community support"] },
  { id:"starter", name:"Starter", price:"$47", blurb:"For small teams publishing for one brand.", href:process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER ?? "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00", features:["Insights across 5 answer engines","10,000 tasks / month","1 brand kit, 3 knowledge bases","Live chat support"] },
  { id:"growth", name:"Growth", price:"$57", blurb:"For teams scaling content and tracking.", href:process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH ?? "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01", features:["Insights across 10+ answer engines","100,000 tasks / month","CMS, SEO and social integrations","Unlimited seats"] },
  { id:"scale", name:"Scale", price:"$97", blurb:"For organizations that need custom depth.", href:process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE ?? "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02", features:["Custom prompt and page limits","Custom agent builds","Unlimited brand kits and knowledge bases","Dedicated account manager"] },
];
export const taskLimits: Record<string, number> = { free: 50, starter: 10000, growth: 100000, scale: 1000000 };
