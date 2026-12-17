import type { PostComment } from "@/types/post";

import { apiClient } from "./clients";

export async function getComments(postId: string): Promise<PostComment[]> {
  const { data } = await apiClient.get<PostComment[]>(
    `/posts/${postId}/comments`,
  );
  return data;
}

/** Returns the new comment's id. */
export async function createComment(
  postId: string,
  content: string,
  repliedTo?: string,
): Promise<string> {
  const { data } = await apiClient.post<string>(`/posts/${postId}/comments`, {
    content,
    repliedTo,
  });
  return data;
}

export async function setCommentLike(
  postId: string,
  commentId: string,
  isLiked: boolean,
): Promise<void> {
  await apiClient.post(
    `/posts/${postId}/comments/${commentId}/toggle-reaction`,
    { isLiked },
  );
}
