"use client";

import BackBar from "@/components/common/BackBar";
import NotFoundPage from "@/components/common/NotFoundPage";
import PageColumn from "@/components/common/PageColumn";
import Sheet from "@/components/common/Sheet";
import PostCard from "@/components/posts/post-list/PostCard";
import PostsLoading from "@/components/posts/post-list/PostsLoading";
import PostCommentsSection from "@/components/posts/post-view/PostCommentsSection";
import { usePost } from "@/hooks/usePost";

export default function PostPage({ postId }: { postId: string }) {
  const { data: post, isLoading } = usePost(postId);

  if (!isLoading && !post) {
    return (
      <NotFoundPage
        title="Post not found"
        description="It may have been deleted by its author."
      />
    );
  }

  return (
    <PageColumn>
      <BackBar title="Post" />
      {post ? (
        <Sheet>
          <PostCard post={post} linkToPost={false} isFirst />
          <PostCommentsSection postId={postId} />
        </Sheet>
      ) : (
        <PostsLoading cardNumber={1} />
      )}
    </PageColumn>
  );
}
