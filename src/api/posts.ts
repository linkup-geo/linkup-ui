import type { PagedResult } from "@/types/api";
import type { Post, PostListFilters } from "@/types/post";

import { apiClient } from "./clients";

export const DEFAULT_PAGE_SIZE = 10;

export async function fetchPosts(
  filters: PostListFilters,
  cursor: string | null,
): Promise<PagedResult<Post>> {
  const { data } = await apiClient.get<PagedResult<Post>>("/posts", {
    params: { pageSize: DEFAULT_PAGE_SIZE, ...filters, cursor },
  });
  return data;
}

export async function getPost(postId: string): Promise<Post> {
  const { data } = await apiClient.get<Post>(`/posts/${postId}`);
  return data;
}

/** Returns the new post's id. */
export async function createPost(form: FormData): Promise<string> {
  const { data } = await apiClient.post<string>("/posts", form);
  return data;
}

export async function updatePost(
  postId: string,
  form: FormData,
): Promise<void> {
  await apiClient.patch(`/posts/${postId}`, form);
}

export async function deletePost(postId: string): Promise<void> {
  await apiClient.delete(`/posts/${postId}`);
}

export async function setPostLike(
  postId: string,
  isLiked: boolean,
): Promise<void> {
  await apiClient.post(`/posts/${postId}/toggle-reaction`, { isLiked });
}
