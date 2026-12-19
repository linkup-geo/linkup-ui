import type { Post } from "@/types/post";
import type { UserProfile } from "@/types/user";

const TIMEOUT_MS = 3000;

/** Public data for page titles and link previews; null when there is none. */
async function getPublic<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

export const getPublicPost = (postId: string) =>
  getPublic<Post>(`/posts/${encodeURIComponent(postId)}`);

export const getPublicUser = (userId: string) =>
  getPublic<UserProfile>(`/users/${encodeURIComponent(userId)}`);
