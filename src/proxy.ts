import { type NextRequest, NextResponse } from "next/server";

import { SESSION_COOKIE } from "@/server/sessionCookies";
import { loginHref } from "@/utils/links";

/**
 * Sends visitors to the login page before anything is rendered. Only a
 * shortcut: the API decides what someone may see, and `RequireLogin` handles
 * sessions that end while the page is open.
 */
export function proxy({ cookies, nextUrl }: NextRequest) {
  if (cookies.has(SESSION_COOKIE)) return NextResponse.next();
  const login = loginHref(nextUrl.pathname + nextUrl.search);
  return NextResponse.redirect(new URL(login, nextUrl));
}

export const config = {
  matcher: ["/profile", "/verify-email", "/create-post", "/edit-post/:postId*"],
};
