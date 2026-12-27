import { notFound } from "next/navigation";

import { queryKeys } from "@/api/queryKeys";
import { isFirstLoad, loadPosts, loadUser } from "@/server/api";
import { postListEntry } from "@/server/postListEntry";
import ServerData from "@/server/ServerData";

/** Loads the user here for the same reason as the post page's layout. */
export default async function Layout({
  params,
  children,
}: LayoutProps<"/users/[userId]">) {
  if (!(await isFirstLoad())) return children;

  const { userId } = await params;
  const filters = { sort: "recent", authorId: userId } as const;
  const [user, posts] = await Promise.all([
    loadUser(userId),
    loadPosts(filters),
  ]);
  if (user === null) notFound();

  return (
    <ServerData
      entries={[[queryKeys.user(userId), user], postListEntry(filters, posts)]}
    >
      {children}
    </ServerData>
  );
}
