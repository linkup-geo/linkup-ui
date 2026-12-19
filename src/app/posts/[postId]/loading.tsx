"use client";

import BackBar from "@/components/common/BackBar";
import PageColumn from "@/components/common/PageColumn";
import PostsLoading from "@/components/posts/post-list/PostsLoading";

/** Preloaded with the links to a post, so it opens at once. */
export default function Loading() {
  return (
    <PageColumn>
      <BackBar title="Post" />
      <PostsLoading cardNumber={1} />
    </PageColumn>
  );
}
