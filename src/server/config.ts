import "server-only";

/** The API's address, for paths that start with /api. */
export function apiUrl(path: string) {
  const origin = process.env.API_URL;
  if (!origin) throw new Error("Set API_URL (see .env.example)");
  return new URL(path, origin);
}

/**
 * Proves to the API that a request comes from our server and says which visitor
 * it is for, so the API can limit login attempts per person.
 */
export function proxyHeaders(clientIp: string | undefined) {
  const secret = process.env.API_PROXY_SECRET;
  const headers: Record<string, string> = {};
  if (secret) {
    headers["X-LinkUp-Proxy-Secret"] = secret;
    if (clientIp) headers["X-LinkUp-Client-IP"] = clientIp;
  }
  return headers;
}
