// @vitest-environment node
import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { proxyToApi } from "./apiProxy";

vi.mock("server-only", () => ({}));

const fetchMock = vi.fn<typeof fetch>();
vi.stubGlobal("fetch", fetchMock);
vi.stubEnv("API_URL", "http://api.internal:5000");
vi.stubEnv("API_PROXY_SECRET", "secret");

const SITE = "https://linkup.test";

function request(path: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers);
  headers.set("host", "linkup.test");
  return new NextRequest(`${SITE}${path}`, {
    ...init,
    headers,
  } as ConstructorParameters<typeof NextRequest>[1]);
}

const post = (path: string, headers: Record<string, string> = {}) =>
  request(path, { method: "POST", headers: { origin: SITE, ...headers } });

const sentHeaders = () => fetchMock.mock.calls[0][1]!.headers as Headers;

const jwt = (exp: number) =>
  `h.${Buffer.from(JSON.stringify({ exp })).toString("base64url")}.s`;

beforeEach(() => {
  fetchMock.mockReset();
  fetchMock.mockImplementation(async () => Response.json({ ok: true }));
});

describe("proxyToApi", () => {
  it("turns the access cookie into a bearer token", async () => {
    const response = await proxyToApi(
      request("/api/posts?page=2", {
        headers: {
          cookie: "linkup_access=abc; linkup_session=1; other=x",
          authorization: "Bearer forged",
        },
      }),
    );
    expect(String(fetchMock.mock.calls[0][0])).toBe(
      "http://api.internal:5000/api/posts?page=2",
    );
    expect(sentHeaders().get("authorization")).toBe("Bearer abc");
    expect(sentHeaders().get("cookie")).toBeNull();
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    expect(await response.json()).toEqual({ ok: true });
  });

  it("sends the visitor's address, not one they invented", async () => {
    await proxyToApi(
      request("/api/posts", {
        headers: {
          "x-forwarded-for": "6.6.6.6, 203.0.113.7",
          "x-linkup-client-ip": "6.6.6.6",
        },
      }),
    );
    expect(sentHeaders().get("x-linkup-client-ip")).toBe("203.0.113.7");
    expect(sentHeaders().get("x-linkup-proxy-secret")).toBe("secret");
    expect(sentHeaders().get("x-forwarded-for")).toBeNull();
  });

  it.each(["/api/health", "/api/authx", "/api/posts/../../admin", "/api/"])(
    "refuses %s",
    async (path) => {
      expect((await proxyToApi(request(path))).status).toBe(404);
      expect(fetchMock).not.toHaveBeenCalled();
    },
  );

  it.each([undefined, "null", "https://evil.test", "https://linkup.test.evil"])(
    "refuses writes from %s",
    async (origin) => {
      const response = await proxyToApi(
        request("/api/posts", {
          method: "POST",
          headers: origin ? { origin } : {},
        }),
      );
      expect(response.status).toBe(403);
      expect(fetchMock).not.toHaveBeenCalled();
    },
  );

  it("keeps tokens out of the page", async () => {
    const token = jwt(Date.now() / 1000 + 900);
    const answer = Response.json(token);
    answer.headers.append(
      "set-cookie",
      "linkup_refresh=r1; expires=Sat, 26 Dec 2026 10:00:00 GMT; path=/api/auth; secure; samesite=none; httponly",
    );
    fetchMock.mockResolvedValue(answer);

    const response = await proxyToApi(post("/api/auth/login"));

    expect(response.status).toBe(204);
    expect(await response.text()).toBe("");
    const [refresh, session, access] = response.headers.getSetCookie();
    expect(refresh).toMatch(/^linkup_refresh=r1;.*SameSite=Lax.*httponly/);
    expect(session).toMatch(/^linkup_session=\d+; Expires=Sat, 26 Dec 2026/);
    expect(access).toMatch(/^linkup_access=h\..*Max-Age=88\d; HttpOnly/);
  });

  it("clears the session when the refresh token is refused", async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 401 }));
    const response = await proxyToApi(post("/api/auth/refresh-token"));
    expect(response.status).toBe(401);
    expect(response.headers.getSetCookie()).toEqual([
      expect.stringMatching(/^linkup_access=; Max-Age=0/),
      expect.stringMatching(/^linkup_session=; Max-Age=0/),
    ]);
  });

  it("answers 502 when the API is down", async () => {
    fetchMock.mockRejectedValue(new TypeError("fetch failed"));
    const response = await proxyToApi(request("/api/posts"));
    expect(response.status).toBe(502);
    expect(response.headers.get("content-type")).toContain("problem+json");
  });
});
