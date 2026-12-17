import { ArticleOutlined, CloudOffOutlined } from "@mui/icons-material";
import { Box, Button, CircularProgress } from "@mui/material";
import type { ReactNode } from "react";
import { useInView } from "react-intersection-observer";

import StatusPage from "@/components/common/StatusPage";
import { usePostList } from "@/hooks/usePostList";
import type { PostListFilters } from "@/types/post";

import PostsList from "./PostsList";
import PostsLoading from "./PostsLoading";

type PostFeedProps = {
  filters: PostListFilters;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
};

/** A post list that loads more as you scroll, with loading, empty and error states. */
export default function PostFeed({
  filters,
  emptyTitle = "No posts here yet",
  emptyDescription,
  emptyAction,
}: PostFeedProps) {
  const {
    posts,
    isPending,
    isError,
    refetch,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = usePostList(filters);

  const { ref: loadMoreRef } = useInView({
    rootMargin: "400px",
    onChange: (inView) => {
      if (inView && hasNextPage && !isFetchingNextPage) fetchNextPage();
    },
  });

  if (isError) {
    return (
      <StatusPage
        icon={<CloudOffOutlined />}
        title="Couldn't load posts"
        description="Check your connection and try again."
        action={<Button onClick={() => refetch()}>Try again</Button>}
      />
    );
  }
  if (isPending) return <PostsLoading />;
  if (posts.length === 0) {
    return (
      <StatusPage
        icon={<ArticleOutlined />}
        title={emptyTitle}
        description={emptyDescription}
        action={emptyAction}
      />
    );
  }

  return (
    <>
      <PostsList posts={posts} />
      {hasNextPage && <div ref={loadMoreRef} />}
      {isFetchingNextPage && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
          <CircularProgress size={28} />
        </Box>
      )}
    </>
  );
}
