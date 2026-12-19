import "server-only";

import type { InfiniteData } from "@tanstack/react-query";

import { queryKeys } from "@/api/queryKeys";
import type { PagedResult } from "@/types/api";
import type { Post, PostListFilters } from "@/types/post";

import type { Entry } from "./ServerData";

/** A list's first page, in the shape `usePostList` keeps it. */
export const postListEntry = (
  filters: PostListFilters,
  page: PagedResult<Post> | null | undefined,
): Entry => [
  queryKeys.postList(filters),
  page &&
    ({ pages: [page], pageParams: [null] } satisfies InfiniteData<
      PagedResult<Post>,
      string | null
    >),
];
