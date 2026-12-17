import { queryOptions, useQuery } from "@tanstack/react-query";

import { getPost } from "@/api/posts";
import { queryKeys } from "@/api/queryKeys";

export const postQuery = (postId: string) =>
  queryOptions({
    queryKey: queryKeys.post(postId),
    queryFn: () => getPost(postId),
  });

export function usePost(postId: string) {
  return useQuery(postQuery(postId));
}
