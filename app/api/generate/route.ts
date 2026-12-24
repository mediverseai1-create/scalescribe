import { NextResponse } from "next/server"; import { userClient, usage } from "@/lib/serverAuth"; import { gemini } from "@/lib/gemini";
export async function POST(req: Request) {
  const a = await userClient(req); if (!a) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { kind, input, brandKitId, docId } = await req.json();
  if (!["brief","draft","refresh","faq"].includes(kind) || typeof input !== "string" || input.length < 5 || input.length > 8000) return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  const u = await usage(a.sb, a.user.id); if (u.used >= u.limit) return NextResponse.json({ error: `Monthly task limit reached for the ${u.plan} plan. Upgrade in Billing.` }, { status: 402 });
  let ctx = "";
  if (brandKitId) { const { data } = await a.sb.from("brand_kits").select("*").eq("id", brandKitId).single(); if (data) ctx += `Brand voice: ${data.voice}\nApproved facts: ${data.facts}\nNever use: ${data.banned}\n`; }
  if (docId) { const { data } = await a.sb.from("knowledge_docs").select("title,body").eq("id", docId).single(); if (data) ctx += `Source material (${data.title}):\n${String(data.body).slice(0, 12000)}\n`; }
  const task = { brief: "Write a content brief with target questions, outline and key points.", draft: "Write a complete, accurate article draft.", refresh: "Rewrite the following page text so it is clearer and answer-ready, keeping facts intact.", faq: "Write an FAQ section with concise, factual answers." }[kind as string];
  try {
    const output = await gemini(`${task}\nOnly use facts from the context or input; do not invent statistics.\n${ctx}\nInput:\n${input}`);
    const { error } = await a.sb.from("content_tasks").insert({ kind, input, output }); if (error) throw new Error(error.message);
    return NextResponse.json({ output });
  } catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 502 }); }
}
