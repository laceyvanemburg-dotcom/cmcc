import { interestIntegration, sameOrigin } from "@/lib/interest-integration";
import { validateInterest } from "@/lib/interest-validation";

export const runtime = "nodejs";
const unavailable = "We couldn’t save your details. Please try again shortly, or contact the farm at (870) 214-3865.";
export async function POST(request: Request) {
  if (!sameOrigin(request)) return Response.json({ error: "Please submit using the form on our website." }, { status: 403 });
  const integration = interestIntegration();
  if (!integration) return Response.json({ error: unavailable }, { status: 503 });
  let payload: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) throw new Error("Missing body");
    const chunks: Uint8Array[] = [];
    let length = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > 16384) { await reader.cancel(); return Response.json({ error: "Please shorten your notes." }, { status: 413 }); }
      chunks.push(value);
    }
    payload = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch { return Response.json({ error: "Please check your form and try again." }, { status: 400 }); }
  if (payload && typeof payload === "object" && "website" in payload && payload.website) return Response.json({ ok: true });
  const input = validateInterest(payload);
  if (!input) return Response.json({ error: "Please check your name, phone or email, and selections." }, { status: 400 });
  try {
    const result = await fetch(integration.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${integration.token}` },
      body: JSON.stringify(input),
      signal: AbortSignal.timeout(20000),
      redirect: "error",
      cache: "no-store",
    });
    if (result.status === 429) return Response.json({ error: "Too many attempts. Please try again later." }, { status: 429 });
    if (!result.ok) throw new Error("Interest-list service unavailable");
    const receipt = await result.json();
    if (receipt.ok !== true || receipt.id !== input.id) throw new Error("Missing save confirmation");
    return Response.json({ ok: true });
  } catch {
    console.error("Interest-list submission could not be stored");
    return Response.json({ error: unavailable }, { status: 503 });
  }
}
