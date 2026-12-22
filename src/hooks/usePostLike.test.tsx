import {
  type InfiniteData,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { setPostLike } from "@/api/posts";
import { queryKeys } from "@/api/queryKeys";
import type { PagedResult } from "@/types/api";
import type { Post } from "@/types/post";

import { usePostLike } from "./usePostLike";

vi.mock("@/api/posts", () => ({ setPostLike: vi.fn() }));

const post = {
  id: "p1",
  reactionCount: 3,
  isLikedByCurrentUser: false,
} as Post;
const other = {
  id: "p2",
  reactionCount: 1,
  isLikedByCurrentUser: false,
} as Post;

const feedKey = queryKeys.postList({ sort: "recent" });
const feed = (): InfiniteData<PagedResult<Post>> => ({
  pages: [{ items: [post, other], nextCursor: null }],
  pageParams: [null],
});

let queryClient: QueryClient;
const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

const feedPost = (id: string) =>
  queryClient
    .getQueryData<InfiniteData<PagedResult<Post>>>(feedKey)!
    .pages[0].items.find((p) => p.id === id)!;

describe("usePostLike", () => {
  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: { mutations: { retry: false } },
    });
    queryClient.setQueryData(feedKey, feed());
    queryClient.setQueryData(queryKeys.post("p1"), post);
  });

  it("updates the feed and the post page together", async () => {
    vi.mocked(setPostLike).mockResolvedValue(undefined as never);
    const { result } = renderHook(() => usePostLike(), { wrapper });

    await act(() =>
      result.current.mutateAsync({ postId: "p1", isLiked: true }),
    );

    expect(feedPost("p1")).toMatchObject({
      isLikedByCurrentUser: true,
      reactionCount: 4,
    });
    expect(queryClient.getQueryData(queryKeys.post("p1"))).toMatchObject({
      isLikedByCurrentUser: true,
      reactionCount: 4,
    });
    expect(feedPost("p2")).toBe(other);
  });

  it("rolls every cache back when the request fails", async () => {
    vi.mocked(setPostLike).mockRejectedValue(new Error("boom"));
    const { result } = renderHook(() => usePostLike(), { wrapper });

    act(() => result.current.mutate({ postId: "p1", isLiked: true }));
    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(feedPost("p1")).toEqual(post);
    expect(queryClient.getQueryData(queryKeys.post("p1"))).toEqual(post);
  });
});
