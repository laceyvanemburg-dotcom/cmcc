export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try { return new URL(origin).host === request.headers.get("host"); } catch { return false; }
}

export function interestIntegration() {
  const endpoint = process.env.HERDMIND_INTEREST_URL;
  const token = process.env.HERDMIND_INTEREST_TOKEN;
  if (!endpoint || !token || token.length < 32) return null;
  try {
    const url = new URL(endpoint);
    if (url.protocol !== "https:" && !(process.env.NODE_ENV !== "production" && url.hostname === "localhost")) return null;
    return { endpoint: url.toString(), token };
  } catch { return null; }
}
