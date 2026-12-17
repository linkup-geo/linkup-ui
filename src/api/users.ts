import type { PagedResult } from "@/types/api";
import type { RecommendedUser, SearchedUser, UserProfile } from "@/types/user";

import { apiClient } from "./clients";

export const SEARCH_PAGE_SIZE = 20;

export async function getUser(userId: string): Promise<UserProfile> {
  const { data } = await apiClient.get<UserProfile>(`/users/${userId}`);
  return data;
}

/** Sets the follow state; the API ignores a request that changes nothing. */
export async function setFollow(
  userId: string,
  isFollowed: boolean,
): Promise<void> {
  await apiClient.post(`/users/${userId}/toggle-follow`, { isFollowed });
}

export async function getRecommendedUsers(): Promise<RecommendedUser[]> {
  const { data } = await apiClient.get<RecommendedUser[]>("/users/recommended");
  return data;
}

export async function searchUsers(
  displayName: string,
  cursor: string,
): Promise<PagedResult<SearchedUser>> {
  const { data } = await apiClient.get<PagedResult<SearchedUser>>("/users", {
    params: { displayName, cursor, pageSize: SEARCH_PAGE_SIZE },
  });
  return data;
}
