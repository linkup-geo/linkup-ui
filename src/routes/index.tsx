import { PersonSearchOutlined } from "@mui/icons-material";
import { Box } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

import { RouterButton } from "@/components/common/RouterLinks";
import AddNewPostButton from "@/components/posts/post-list/AddNewPostButton";
import FilteringTabs from "@/components/posts/post-list/FilteringTabs";
import PostFeed from "@/components/posts/post-list/PostFeed";
import { useAuth } from "@/contexts/AuthProvider";
import { feedSearchSchema } from "@/schemas/searchSchemas";

export const Route = createFileRoute("/")({
  validateSearch: feedSearchSchema,
  component: FeedPage,
});

function FeedPage() {
  const { sort } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { isLoggedIn } = useAuth();

  return (
    <>
      <FilteringTabs
        sort={sort}
        setFilter={(next) =>
          navigate({ search: { sort: next }, replace: true })
        }
      />
      <Box
        sx={{ width: "100%", maxWidth: 650, mx: "auto", py: { xs: 2, sm: 4 } }}
      >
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
              }
            : {
                emptyTitle: "No posts yet",
                emptyDescription: "Be the first to share a place.",
                emptyAction: isLoggedIn && (
                  <RouterButton to="/create-post" variant="contained">
                    Create a post
                  </RouterButton>
                ),
              })}
        />
      </Box>
      {isLoggedIn && <AddNewPostButton />}
    </>
  );
}
