import { feedSearchSchema } from "@/schemas/searchSchemas";
import { isFirstLoad, loadPosts } from "@/server/api";
import { postListEntry } from "@/server/postListEntry";
import ServerData from "@/server/ServerData";

import FeedPage from "./FeedPage";

export default async function Page({ searchParams }: PageProps<"/">) {
  if (!(await isFirstLoad())) return <FeedPage />;

  const filters = feedSearchSchema.parse(await searchParams);
  return (
    <ServerData entries={[postListEntry(filters, await loadPosts(filters))]}>
      <FeedPage />
    </ServerData>
  );
}
