import "server-only";

import { cookies } from "next/headers";
import { cache } from "react";

import type { Post } from "@/types/post";
import type { CurrentUser, UserProfile } from "@/types/user";

import { apiUrl, proxyHeaders } from "./config";
import { ACCESS_COOKIE } from "./sessionCookies";

const TIMEOUT_MS = 5000;

/**
 * Data for rendering a page, as the current user sees it. Null when there is
 * none or the API can't answer: the browser then asks itself. Never refreshes
 * a token, because a page that is closed early would lose the new one.
 */
async function get<T>(path: string): Promise<T | null> {
  const token = (await cookies()).get(ACCESS_COOKIE)?.value;
  try {
    const response = await fetch(apiUrl(`/api${path}`), {
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: {
        ...proxyHeaders(undefined),
        ...(token && { authorization: `Bearer ${token}` }),
      },
    });
    return response.ok ? ((await response.json()) as T) : null;
  } catch {
    return null;
  }
}

// `cache` shares one request between everything that renders the same page.
export const loadCurrentUser = cache(async () =>
  (await cookies()).has(ACCESS_COOKIE) ? get<CurrentUser>("/auth/me") : null,
);

export const loadPost = cache((postId: string) =>
  get<Post>(`/posts/${encodeURIComponent(postId)}`),
);

export const loadUser = cache((userId: string) =>
  get<UserProfile>(`/users/${encodeURIComponent(userId)}`),
);
