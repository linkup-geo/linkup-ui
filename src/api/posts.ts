import type { PagedResult } from "@/types/api";
import type {
  CreatePostPayload,
  EditPostPayload,
  Post,
  PostListFilters,
} from "@/types/post";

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
export async function createPost(payload: CreatePostPayload): Promise<string> {
  const { data } = await apiClient.post<string>("/posts", payload);
  return data;
}

export async function updatePost(
  postId: string,
  payload: EditPostPayload,
): Promise<void> {
  await apiClient.patch(`/posts/${postId}`, payload);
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
