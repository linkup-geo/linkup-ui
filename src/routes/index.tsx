import { PersonSearchOutlined } from "@mui/icons-material";
import { Button } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

import PageColumn from "@/components/common/PageColumn";
import { RouterButton } from "@/components/common/RouterLinks";
import AddNewPostButton from "@/components/posts/post-list/AddNewPostButton";
import FilteringTabs from "@/components/posts/post-list/FilteringTabs";
import PostFeed from "@/components/posts/post-list/PostFeed";
import { useAuth } from "@/contexts/AuthProvider";
import { postListQuery } from "@/hooks/usePostList";
import { feedSearchSchema } from "@/schemas/searchSchemas";

export const Route = createFileRoute("/")({
  validateSearch: feedSearchSchema,
  loaderDeps: ({ search }) => ({ sort: search.sort }),
  // Ask for the posts while the page's code is still loading, without waiting.
  loader: ({ context, deps }) => {
    void context.queryClient.prefetchInfiniteQuery(postListQuery(deps));
  },
  component: FeedPage,
});

function scrollToTop() {
  const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: isCalm ? "auto" : "smooth" });
}

function FeedPage() {
  const { sort } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { isLoggedIn } = useAuth();

  return (
    <PageColumn>
      <FilteringTabs
        sort={sort}
        setFilter={(next) =>
          navigate({ search: { sort: next }, replace: true })
        }
      />
      <PostFeed
        filters={{ sort }}
        {...(sort === "following"
          ? {
              emptyTitle: "Your following feed is empty",
              emptyDescription: "Follow people to see their posts here.",
              emptyAction: (
                <RouterButton
                  to="/search"
                  variant="contained"
                  startIcon={<PersonSearchOutlined />}
                >
                  Find people to follow
                </RouterButton>
              ),
              endTitle: "You're all caught up",
              endAction: (
                <RouterButton to="/search">Find more people</RouterButton>
              ),
            }
          : {
              emptyTitle: "No posts yet",
              emptyDescription: "Be the first to share a place.",
              emptyAction: isLoggedIn && (
                <RouterButton to="/create-post" variant="contained">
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
