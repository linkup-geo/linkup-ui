import { type NextRequest, NextResponse } from "next/server";

import { contentSecurityPolicy } from "@/server/contentSecurityPolicy";
import { SESSION_COOKIE } from "@/server/sessionCookies";
import { loginHref } from "@/utils/links";

const NEEDS_LOGIN = /^\/(profile|verify-email|create-post|edit-post)(\/|$)/;

const CSP = "Content-Security-Policy";

/** Runs before every page. */
export function proxy({ cookies, headers, nextUrl }: NextRequest) {
  // Only a shortcut: the API decides what someone may see, and `RequireLogin`
  // handles sessions that end while the page is open.
  if (NEEDS_LOGIN.test(nextUrl.pathname) && !cookies.has(SESSION_COOKIE)) {
    const login = loginHref(nextUrl.pathname + nextUrl.search);
    return NextResponse.redirect(new URL(login, nextUrl));
  }

  // Next.js reads the nonce from the request and puts it on its scripts.
  const policy = contentSecurityPolicy(btoa(crypto.randomUUID()));
  const requestHeaders = new Headers(headers);
  requestHeaders.set(CSP, policy);
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set(CSP, policy);
  return response;
}

export const config = {
  // Not for the API, build output and files.
  matcher: ["/((?!api/|_next/|signin-google|.*\\.).*)"],
};
