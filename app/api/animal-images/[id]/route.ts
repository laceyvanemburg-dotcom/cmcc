import { animalIntegration } from "@/lib/published-animals";

export const runtime = "nodejs";
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-f0-9]{64}$/.test(id)) return new Response(null, { status: 404 });
  try {
    const integration = animalIntegration();
    if (!integration) return new Response(null, { status: 404 });
    const url = integration.endpoint.replace(/\/animals$/, `/images/${id}`);
    const response = await fetch(url, { headers: { Authorization: `Bearer ${integration.token}` }, cache: "no-store", redirect: "error", signal: AbortSignal.timeout(15000) });
    if (!response.ok) return new Response(null, { status: response.status === 404 ? 404 : 503 });
    const type = response.headers.get("content-type")?.split(";")[0];
    if (!type || !["image/jpeg", "image/png", "image/webp"].includes(type)) return new Response(null, { status: 502 });
    return new Response(response.body, { headers: { "Content-Type": type, "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" } });
  } catch { return new Response(null, { status: 503 }); }
}
