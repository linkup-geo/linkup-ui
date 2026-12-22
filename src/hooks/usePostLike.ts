import {
  type InfiniteData,
  type QueryKey,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { setPostLike } from "@/api/posts";
import { queryKeys } from "@/api/queryKeys";
import type { PagedResult } from "@/types/api";
import type { Post } from "@/types/post";

type Variables = { postId: string; isLiked: boolean };

const applyLike = (post: Post, { postId, isLiked }: Variables): Post =>
  post.id !== postId || post.isLikedByCurrentUser === isLiked
    ? post
    : {
        ...post,
        isLikedByCurrentUser: isLiked,
        reactionCount: post.reactionCount + (isLiked ? 1 : -1),
      };

/** Likes or unlikes a post, updating every feed and the post page at once. */
export function usePostLike() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ postId, isLiked }: Variables) =>
      setPostLike(postId, isLiked),

    onMutate: async (variables) => {
      const postKey = queryKeys.post(variables.postId);
      await Promise.all([
        queryClient.cancelQueries({ queryKey: queryKeys.postLists }),
        queryClient.cancelQueries({ queryKey: postKey }),
      ]);

      const snapshot: [QueryKey, unknown][] = [
        ...queryClient.getQueriesData({ queryKey: queryKeys.postLists }),
        ...queryClient.getQueriesData({ queryKey: postKey }),
      ];

      queryClient.setQueriesData<InfiniteData<PagedResult<Post>>>(
        { queryKey: queryKeys.postLists },
        (data) =>
          data && {
            ...data,
            pages: data.pages.map((page) => ({
              ...page,
              items: page.items.map((post) => applyLike(post, variables)),
            })),
          },
      );
      queryClient.setQueryData<Post>(
        postKey,
        (post) => post && applyLike(post, variables),
      );

      return { snapshot };
    },

    onError: (_error, _variables, context) => {
      context?.snapshot.forEach(([key, data]) =>
        queryClient.setQueryData(key, data),
      );
    },
  });
}
