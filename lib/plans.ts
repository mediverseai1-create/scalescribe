export const plans = [
  { id:"free", name:"Free", price:"$0", blurb:"Prove the value on your priority questions.", href:"/signup", features:["50 AI tasks per month","Visibility tracking","All four content agents","Brand kits and knowledge base"] },
  { id:"starter", name:"Starter", price:"$47", blurb:"For teams building AI visibility for a first brand.", href:process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER ?? "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00", features:["10,000 AI tasks per month","Visibility tracking","All four content agents","Brand kits and knowledge base"] },
  { id:"growth", name:"Growth", price:"$57", blurb:"For growth teams running content at volume.", href:process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH ?? "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01", features:["100,000 AI tasks per month","Visibility tracking","All four content agents","Brand kits and knowledge base"] },
  { id:"scale", name:"Scale", price:"$97", blurb:"For organizations and agencies operating at scale.", href:process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE ?? "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02", features:["1,000,000 AI tasks per month","Visibility tracking","All four content agents","Brand kits and knowledge base"] },
];
export const taskLimits: Record<string, number> = { free: 50, starter: 10000, growth: 100000, scale: 1000000 };
