import { Box, Tab, Tabs } from "@mui/material";
import { lazy, Suspense, useState } from "react";

import PageColumn from "@/components/common/PageColumn";
import RouteLoader from "@/components/common/RouteLoader";
import StickyBar from "@/components/common/StickyBar";
import PostFeed from "@/components/posts/post-list/PostFeed";

// Leaflet is large; load it only when the map tab is opened.
const UserPostLocations = lazy(
  () => import("@/components/maps/routemap/UserPostLocations"),
);

type UserTab = "posts" | "map";

/** A user's posts and the full-width map of where they posted. */
export default function UserContent({ userId }: { userId: string }) {
  const [tab, setTab] = useState<UserTab>("posts");

  const tabs = (
    <StickyBar hideOnScroll>
      <Tabs
        value={tab}
        onChange={(_, value: UserTab) => setTab(value)}
        aria-label="Profile content"
      >
        <Tab label="Posts" value="posts" />
        <Tab label="Map" value="map" />
      </Tabs>
    </StickyBar>
  );

  if (tab === "map") {
    return (
      <>
        {tabs}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            height: "calc(100dvh - 132px)",
            minHeight: 280,
          }}
        >
          <Suspense fallback={<RouteLoader label="Loading the map" />}>
            <UserPostLocations userId={userId} />
          </Suspense>
        </Box>
      </>
    );
  }

  return (
    <PageColumn>
      {tabs}
      <PostFeed
        filters={{ sort: "recent", authorId: userId }}
        emptyTitle="No posts yet"
      />
    </PageColumn>
  );
}
