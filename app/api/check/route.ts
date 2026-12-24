import { NextResponse } from "next/server"; import { userClient } from "@/lib/serverAuth"; import { gemini } from "@/lib/gemini";
export async function POST(req: Request) {
  const a = await userClient(req); if (!a) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await req.json();
  const { data: row } = await a.sb.from("tracked_prompts").select("*").eq("id", id).single(); if (!row) return NextResponse.json({ error: "Not found" }, { status: 404 });
  try {
    const answer = await gemini(row.prompt);
    const mentioned = answer.toLowerCase().includes(String(row.brand).toLowerCase()); // deterministic check, not AI-judged
    await a.sb.from("tracked_prompts").update({ last_mentioned: mentioned, last_answer: answer, last_checked: new Date().toISOString() }).eq("id", id);
    return NextResponse.json({ mentioned });
  } catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 502 }); }
}
