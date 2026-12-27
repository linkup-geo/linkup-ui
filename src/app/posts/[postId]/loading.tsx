"use client";

import { useParams } from "next/navigation";

import PostPage from "./PostPage";

/**
 * Preloaded with the links to a post, so it opens at once: with the post from
 * the feed if that is loaded, and it starts loading the rest.
 */
export default function Loading() {
  const { postId } = useParams<{ postId: string }>();
  return <PostPage postId={postId} />;
}
