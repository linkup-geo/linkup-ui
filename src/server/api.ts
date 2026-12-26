import "server-only";

import { cookies, headers } from "next/headers";
import { cache } from "react";

import type { PagedResult } from "@/types/api";
import type { Post, PostComment, PostListFilters } from "@/types/post";
import type { CurrentUser, UserProfile } from "@/types/user";

import { apiUrl, proxyHeaders } from "./config";
import { ACCESS_COOKIE } from "./sessionCookies";

const TIMEOUT_MS = 5000;

/**
 * Data for rendering a page, as the current user sees it. Null when it doesn't
 * exist, undefined when the API can't tell: the browser then asks itself. Never
 * refreshes a token, because a page that is closed early would lose the new one.
 */
async function get<T>(path: string): Promise<T | null | undefined> {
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
    if (response.ok) return (await response.json()) as T;
    return response.status === 404 ? null : undefined;
  } catch {
    return undefined;
  }
}

/**
 * Whether the browser (or a crawler) is opening this page afresh. When someone
 * moves around inside the app, its scripts load the data themselves: they may
 * have it already, and the page opens without waiting for us.
 */
export async function isFirstLoad() {
  return (await headers()).get("sec-fetch-dest") !== "empty";
}

// `cache` shares one request between everything that renders the same page.
export const loadCurrentUser = cache(async () =>
  (await cookies()).has(ACCESS_COOKIE)
    ? get<CurrentUser>("/auth/me")
    : undefined,
);

export const loadPost = cache((postId: string) =>
  get<Post>(`/posts/${encodeURIComponent(postId)}`),
);

export const loadComments = (postId: string) =>
  get<PostComment[]>(`/posts/${encodeURIComponent(postId)}/comments`);

export const loadUser = cache((userId: string) =>
  get<UserProfile>(`/users/${encodeURIComponent(userId)}`),
);

/** The first page of a post list. */
export const loadPosts = ({ sort, authorId }: PostListFilters) =>
  get<PagedResult<Post>>(
    `/posts?${new URLSearchParams({ sort, ...(authorId && { authorId }) })}`,
  );
