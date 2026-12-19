"use client";

import { PersonSearchOutlined } from "@mui/icons-material";
import { Button } from "@mui/material";

import PageColumn from "@/components/common/PageColumn";
import { RouterButton } from "@/components/common/RouterLinks";
import AddNewPostButton from "@/components/posts/post-list/AddNewPostButton";
import FilteringTabs from "@/components/posts/post-list/FilteringTabs";
import PostFeed from "@/components/posts/post-list/PostFeed";
import { useAuth } from "@/contexts/AuthProvider";
import { replaceSearch, useSearch } from "@/hooks/useSearch";
import { feedSearchSchema } from "@/schemas/searchSchemas";

function scrollToTop() {
  const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: isCalm ? "auto" : "smooth" });
}

export default function FeedPage() {
  const { sort } = useSearch(feedSearchSchema);
  const { isLoggedIn } = useAuth();

  return (
    <PageColumn>
      <FilteringTabs
        sort={sort}
        setFilter={(next) => replaceSearch({ sort: next })}
      />
      <PostFeed
        filters={{ sort }}
        {...(sort === "following"
          ? {
              emptyTitle: "Your following feed is empty",
              emptyDescription: "Follow people to see their posts here.",
              emptyAction: (
                <RouterButton
                  href="/search"
                  variant="contained"
                  startIcon={<PersonSearchOutlined />}
                >
                  Find people to follow
                </RouterButton>
              ),
              endTitle: "You're all caught up",
              endAction: (
                <RouterButton href="/search">Find more people</RouterButton>
              ),
            }
          : {
              emptyTitle: "No posts yet",
              emptyDescription: "Be the first to share a place.",
              emptyAction: isLoggedIn && (
                <RouterButton href="/create-post" variant="contained">
                  Create a post
                </RouterButton>
              ),
              endTitle: "You've reached the end of the road",
              endAction: <Button onClick={scrollToTop}>Back to top</Button>,
            })}
      />
      {isLoggedIn && <AddNewPostButton />}
    </PageColumn>
  );
}
