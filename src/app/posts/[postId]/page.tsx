import type { Metadata } from "next";

import { loadPost } from "@/server/api";
import { sizedImageUrl } from "@/utils/images";

import PostPage from "./PostPage";

const TITLE_LENGTH = 60;
const PREVIEW_IMAGE_WIDTH = 1200;

type Props = PageProps<"/posts/[postId]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { postId } = await params;
  const post = await loadPost(postId);
  if (!post) return { title: "Post" };

  const [photo] = post.photos;
  return {
    title: `${post.author.displayName}: “${post.content.slice(0, TITLE_LENGTH)}”`,
    description: post.content,
    openGraph: {
      siteName: "LinkUp",
      type: "article",
      title: post.author.displayName,
      description: post.content,
      images: photo && sizedImageUrl(photo.url, PREVIEW_IMAGE_WIDTH),
    },
  };
}

export default async function Page({ params }: Props) {
  const { postId } = await params;
  return <PostPage postId={postId} />;
}
