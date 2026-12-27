import { notFound } from "next/navigation";

import { queryKeys } from "@/api/queryKeys";
import { isFirstLoad, loadComments, loadPost } from "@/server/api";
import ServerData from "@/server/ServerData";

/**
 * Loads the post here and not in the page: `loading.tsx` wraps the page, and
 * once it has been sent the answer can no longer become a 404.
 */
export default async function Layout({
  params,
  children,
}: LayoutProps<"/posts/[postId]">) {
  if (!(await isFirstLoad())) return children;

  const { postId } = await params;
  const [post, comments] = await Promise.all([
    loadPost(postId),
    loadComments(postId),
  ]);
  if (post === null) notFound();

  return (
    <ServerData
      entries={[
        [queryKeys.post(postId), post],
        [queryKeys.comments(postId), comments],
      ]}
    >
      {children}
    </ServerData>
  );
}
