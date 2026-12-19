import { createFileRoute } from "@tanstack/react-router";

import BackBar from "@/components/common/BackBar";
import NotFoundPage from "@/components/common/NotFoundPage";
import PageColumn from "@/components/common/PageColumn";
import Sheet from "@/components/common/Sheet";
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
    <PageColumn>
      <BackBar title="Post" />
      {post ? (
        <Sheet>
          <PostCard post={post} linkToPost={false} isFirst />
          <PostCommentsSection postId={postId} />
        </Sheet>
      ) : (
        <PostsLoading cardNumber={1} />
      )}
    </PageColumn>
  );
}
