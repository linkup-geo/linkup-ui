import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { createComment, getComments, setCommentLike } from "@/api/comments";
import { queryKeys } from "@/api/queryKeys";
import type { PostComment } from "@/types/post";
import type { UserSummary } from "@/types/user";

export function useComments(postId: string) {
  return useQuery({
    queryKey: queryKeys.comments(postId),
    queryFn: () => getComments(postId),
  });
}

/** Adds a comment at the top of the list right away, then gives it its real id. */
export function useCreateComment(postId: string, author: UserSummary) {
  const queryClient = useQueryClient();
  const key = queryKeys.comments(postId);

  return useMutation({
    mutationFn: (content: string) => createComment(postId, content),

    onMutate: async (content) => {
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData<PostComment[]>(key);
      const tempId = `temp-${crypto.randomUUID()}`;

      queryClient.setQueryData<PostComment[]>(key, (comments = []) => [
        {
          id: tempId,
          postId,
          content,
          author,
          reactionCount: 0,
          isLikedByCurrentUser: false,
          repliedTo: null,
          createdAt: new Date().toISOString(),
          updatedAt: null,
        },
        ...comments,
      ]);

      return { previous, tempId };
    },

    onError: (_error, _content, context) => {
      queryClient.setQueryData(key, context?.previous);
    },

    onSuccess: (id, _content, context) => {
      queryClient.setQueryData<PostComment[]>(key, (comments = []) =>
        comments.map((c) => (c.id === context.tempId ? { ...c, id } : c)),
      );
      queryClient.setQueryData(
        queryKeys.post(postId),
        (post: { commentCount: number } | undefined) =>
          post && { ...post, commentCount: post.commentCount + 1 },
      );
    },
  });
}

type LikeVariables = { commentId: string; isLiked: boolean };

export function useCommentLike(postId: string) {
  const queryClient = useQueryClient();
  const key = queryKeys.comments(postId);

  return useMutation({
    mutationFn: ({ commentId, isLiked }: LikeVariables) =>
      setCommentLike(postId, commentId, isLiked),

    onMutate: async ({ commentId, isLiked }) => {
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData<PostComment[]>(key);

      queryClient.setQueryData<PostComment[]>(key, (comments = []) =>
        comments.map((c) =>
          c.id !== commentId || c.isLikedByCurrentUser === isLiked
            ? c
            : {
                ...c,
                isLikedByCurrentUser: isLiked,
                reactionCount: c.reactionCount + (isLiked ? 1 : -1),
              },
        ),
      );

      return { previous };
    },

    onError: (_error, _variables, context) => {
      queryClient.setQueryData(key, context?.previous);
    },
  });
}
