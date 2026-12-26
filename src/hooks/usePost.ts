import {
  type InfiniteData,
  type QueryClient,
  queryOptions,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { getPost } from "@/api/posts";
import { queryKeys } from "@/api/queryKeys";
import type { PagedResult } from "@/types/api";
import type { Post } from "@/types/post";

export const postQuery = (postId: string) =>
  queryOptions({
    queryKey: queryKeys.post(postId),
    queryFn: () => getPost(postId),
  });

/** The post as a loaded feed has it, with the time the feed was loaded. */
function findInLists(queryClient: QueryClient, postId: string) {
  const lists = queryClient
    .getQueryCache()
    .findAll({ queryKey: queryKeys.postLists });

  for (const { state } of lists) {
    const data = state.data as InfiniteData<PagedResult<Post>> | undefined;
    if (!data || state.isInvalidated) continue;
    for (const page of data.pages) {
      const post = page.items.find((item) => item.id === postId);
      if (post) return { post, updatedAt: state.dataUpdatedAt };
    }
  }
}

/** A post. One from a loaded feed shows at once, and is loaded again if old. */
export function usePost(postId: string) {
  const queryClient = useQueryClient();
  return useQuery({
    ...postQuery(postId),
    initialData: () => findInLists(queryClient, postId)?.post,
    initialDataUpdatedAt: () => findInLists(queryClient, postId)?.updatedAt,
  });
}
