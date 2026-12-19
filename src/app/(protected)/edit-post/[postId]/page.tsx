import type { Metadata } from "next";

import EditPostPage from "./EditPostPage";

export const metadata: Metadata = { title: "Edit post" };

export default async function Page({
  params,
}: PageProps<"/edit-post/[postId]">) {
  const { postId } = await params;
  return <EditPostPage postId={postId} />;
}
