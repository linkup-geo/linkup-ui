import type { PostListFilters } from "@/types/post";

/**
 * Every query key in the app. Lists and single items have separate prefixes,
 * so a feed and a post page can be invalidated or cancelled on their own.
 */
export const queryKeys = {
  me: ["me"] as const,

  postLists: ["post-lists"] as const,
  postList: (filters: PostListFilters) => ["post-lists", filters] as const,
  post: (postId: string) => ["post", postId] as const,
  comments: (postId: string) => ["comments", postId] as const,

  user: (userId: string) => ["user", userId] as const,
  userSearches: ["user-search"] as const,
  userSearch: (query: string) => ["user-search", query] as const,
  recommendedUsers: ["recommended-users"] as const,

  userPostLocations: (userId: string) =>
    ["user-post-locations", userId] as const,
  heatmap: (bounds: unknown, zoom: number) =>
    ["heatmap", bounds, zoom] as const,
  clusters: ["clusters"] as const,
};
