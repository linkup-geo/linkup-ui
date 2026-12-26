"use client";

import { notFound } from "next/navigation";

import BackBar from "@/components/common/BackBar";
import ErrorPage from "@/components/common/ErrorPage";
import PageColumn from "@/components/common/PageColumn";
import Sheet from "@/components/common/Sheet";
import PostCard from "@/components/posts/post-list/PostCard";
import PostsLoading from "@/components/posts/post-list/PostsLoading";
import PostCommentsSection from "@/components/posts/post-view/PostCommentsSection";
import { usePost } from "@/hooks/usePost";
import { isMissing } from "@/utils/extractErrorMessage";

export default function PostPage({ postId }: { postId: string }) {
  const { data: post, error, refetch } = usePost(postId);

  if (isMissing(error)) notFound();
  if (error && !post) return <ErrorPage retry={refetch} />;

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
