import { infiniteQueryOptions, useInfiniteQuery } from "@tanstack/react-query";

import { fetchPosts } from "@/api/posts";
import { queryKeys } from "@/api/queryKeys";
import type { PostListFilters } from "@/types/post";

/** Undefined filters are left out of the query key. */
export function postListQuery(filters: PostListFilters) {
  const definedFilters = Object.fromEntries(
    Object.entries(filters).filter(([, value]) => value !== undefined),
  ) as PostListFilters;

  return infiniteQueryOptions({
    queryKey: queryKeys.postList(definedFilters),
    queryFn: ({ pageParam }) => fetchPosts(definedFilters, pageParam),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  });
}

/** An infinite post list. */
export function usePostList(filters: PostListFilters) {
  const query = useInfiniteQuery(postListQuery(filters));
  const posts = query.data?.pages.flatMap((page) => page.items) ?? [];
  return { ...query, posts };
}
