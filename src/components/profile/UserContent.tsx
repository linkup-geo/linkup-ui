import { Box, CircularProgress, Tab, Tabs } from "@mui/material";
import { lazy, Suspense, useState } from "react";

import PostFeed from "@/components/posts/post-list/PostFeed";

// Leaflet is large; load it only when the map tab is opened.
const UserPostLocations = lazy(
  () => import("@/components/maps/routemap/UserPostLocations"),
);

type UserTab = "posts" | "map";

/** A user's posts and the map of where they posted. */
export default function UserContent({ userId }: { userId: string }) {
  const [tab, setTab] = useState<UserTab>("posts");

  return (
    <Box sx={{ width: "100%" }}>
      <Tabs
        value={tab}
        onChange={(_, value: UserTab) => setTab(value)}
        sx={{ borderBottom: 1, borderColor: "divider", mb: 2 }}
      >
        <Tab label="Posts" value="posts" />
        <Tab label="Map" value="map" />
      </Tabs>

      {tab === "posts" ? (
        <PostFeed
          filters={{ sort: "recent", authorId: userId }}
          emptyTitle="No posts yet"
        />
      ) : (
        <Box sx={{ height: "min(70vh, 640px)" }}>
          <Suspense
            fallback={
              <CircularProgress sx={{ display: "block", mx: "auto" }} />
            }
          >
            <UserPostLocations userId={userId} />
          </Suspense>
        </Box>
      )}
    </Box>
  );
}
