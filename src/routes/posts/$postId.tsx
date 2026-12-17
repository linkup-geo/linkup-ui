import { Box } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

import NotFoundPage from "@/components/common/NotFoundPage";
import PostCard from "@/components/posts/post-list/PostCard";
import PostsLoading from "@/components/posts/post-list/PostsLoading";
import PostCommentsSection from "@/components/posts/post-view/PostCommentsSection";
import { postQuery, usePost } from "@/hooks/usePost";

const TITLE_LENGTH = 60;

export const Route = createFileRoute("/posts/$postId")({
  // Starts loading on link hover; a missing post is handled by the page.
  loader: ({ context, params }) =>
    context.queryClient
      .ensureQueryData(postQuery(params.postId))
      .catch(() => null),
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.author.displayName}: “${loaderData.content.slice(0, TITLE_LENGTH)}” · LinkUp`
          : "Post · LinkUp",
      },
    ],
  }),
  component: PostPage,
});

function PostPage() {
  const { postId } = Route.useParams();
  const { data: post, isLoading } = usePost(postId);

  if (!isLoading && !post) {
    return (
      <NotFoundPage
        title="Post not found"
        description="It may have been deleted by its author."
      />
    );
  }

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 1200,
        mx: "auto",
        px: { xs: 0, sm: 2 },
        py: { xs: 0, sm: 3 },
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1fr) minmax(0, 1fr)" },
        gap: { xs: 0, md: 4 },
        alignItems: "start",
      }}
    >
      <Box sx={{ position: { md: "sticky" }, top: { md: 88 } }}>
        {post ? (
          <PostCard
            post={post}
            linkToPost={false}
            sx={{ borderRadius: { xs: 0, sm: 4 } }}
          />
        ) : (
          <PostsLoading cardNumber={1} />
        )}
      </Box>
      <PostCommentsSection postId={postId} />
    </Box>
  );
}
