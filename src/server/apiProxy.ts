import "server-only";

import { type NextRequest, NextResponse } from "next/server";

import { apiUrl, proxyHeaders } from "./config";
import {
  ACCESS_COOKIE,
  accessCookie,
  adoptApiCookie,
  endedSessionCookies,
  REFRESH_COOKIE,
} from "./sessionCookies";

const ALLOWED_PATH = /^\/(api\/(auth|posts|users|geo)(\/|$)|signin-google$)/;
const AUTH_PATH = /^\/(api\/auth\/|signin-google$)/;
const ISSUES_TOKEN = /^\/api\/auth\/(login|register|refresh-token)$/;

const REQUEST_HEADERS = ["accept", "accept-language", "content-type"];
const RESPONSE_HEADERS = ["content-type", "location", "retry-after"];

const TIMEOUT_MS = 30_000;

const problem = (status: number, title: string) =>
  NextResponse.json(
    { status, title },
    { status, headers: { "content-type": "application/problem+json" } },
  );

/** Other sites may link to us, but never change anything in a user's name. */
function isFromThisSite(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  return (
    !!origin && URL.canParse(origin) && !!host && new URL(origin).host === host
  );
}

/**
 * The visitor's address. The last entry comes from the server in front of us;
 * the ones before it can be invented by the visitor.
 */
const clientIp = (request: NextRequest) =>
  request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim();

function requestHeaders(request: NextRequest) {
  const headers = new Headers(proxyHeaders(clientIp(request)));
  for (const name of REQUEST_HEADERS) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  const token = request.cookies.get(ACCESS_COOKIE)?.value;
  if (token) headers.set("authorization", `Bearer ${token}`);

  // Only what the API itself has set: the refresh token and Google's login state.
  const cookies = request.cookies
    .getAll()
    .filter(
      ({ name }) => name === REFRESH_COOKIE || name.startsWith(".AspNetCore."),
    )
    .map(({ name, value }) => `${name}=${value}`);
  if (cookies.length) headers.set("cookie", cookies.join("; "));

  return headers;
}

/**
 * Passes a request of the browser on to the API. The browser's cookie becomes
 * the API's bearer token, and tokens in answers become cookies, so scripts in
 * the page never see one.
 */
export async function proxyToApi(request: NextRequest): Promise<Response> {
  const { pathname, search } = request.nextUrl;
  if (!ALLOWED_PATH.test(pathname)) return problem(404, "Not found");

  const isRead = request.method === "GET" || request.method === "HEAD";
  if (!isRead && !isFromThisSite(request)) {
    return problem(403, "This request came from another site");
  }

  // A browser that gives up mustn't stop a token from being replaced halfway.
  const timeout = AbortSignal.timeout(TIMEOUT_MS);
  const signal = AUTH_PATH.test(pathname)
    ? timeout
    : AbortSignal.any([timeout, request.signal]);

  let answer: Response;
  try {
    answer = await fetch(apiUrl(pathname + search), {
      method: request.method,
      headers: requestHeaders(request),
      body: isRead ? undefined : request.body,
      duplex: "half",
      redirect: "manual",
      cache: "no-store",
      signal,
    } as RequestInit);
  } catch {
    return timeout.aborted
      ? problem(504, "LinkUp is taking too long to answer. Please try again.")
      : problem(502, "LinkUp can't be reached right now. Please try again.");
  }

  const headers = new Headers({ "cache-control": "private, no-store" });
  for (const name of RESPONSE_HEADERS) {
    const value = answer.headers.get(name);
    if (value) headers.set(name, value);
  }
  for (const cookie of answer.headers.getSetCookie()) {
    for (const own of adoptApiCookie(cookie)) headers.append("set-cookie", own);
  }

  const hasEnded =
    (pathname === "/api/auth/logout" && answer.ok) ||
    (pathname === "/api/auth/refresh-token" && answer.status === 401);
  if (hasEnded) {
    for (const cookie of endedSessionCookies())
      headers.append("set-cookie", cookie);
  }

  if (answer.ok && ISSUES_TOKEN.test(pathname)) {
    headers.append("set-cookie", accessCookie((await answer.json()) as string));
    headers.delete("content-type");
    return new Response(null, { status: 204, headers });
  }

  return new Response(answer.body, { status: answer.status, headers });
}
