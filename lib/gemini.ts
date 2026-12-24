export async function gemini(prompt: string): Promise<string> {
  const key = process.env.GEMINI_API_KEY; if (!key) throw new Error("The AI service is temporarily unavailable.");
  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash";
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }) });
  if (!r.ok) throw new Error("The AI service is busy. Please try again shortly.");
  const j = await r.json(); const t = j?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("");
  if (!t) throw new Error("The AI returned no result. Please try again."); return t;
}
