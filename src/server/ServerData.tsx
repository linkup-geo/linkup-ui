import "server-only";

import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
  type QueryKey,
} from "@tanstack/react-query";
import type { ReactNode } from "react";

export type Entry = [QueryKey, unknown];

/**
 * Puts data loaded on the server into the browser's query cache, so the page
 * arrives filled in. Missing entries are left for the browser to load.
 */
export default function ServerData({
  entries,
  children,
}: {
  entries: Entry[];
  children: ReactNode;
}) {
  const client = new QueryClient();
  for (const [key, data] of entries) {
    if (data) client.setQueryData(key, data);
  }
  return (
    <HydrationBoundary state={dehydrate(client)}>{children}</HydrationBoundary>
  );
}
