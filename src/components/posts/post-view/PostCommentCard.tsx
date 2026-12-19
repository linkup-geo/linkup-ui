import { Favorite, FavoriteBorder } from "@mui/icons-material";
import { Box, IconButton, Typography } from "@mui/material";
import { format } from "date-fns";

import UserAvatar from "@/components/auth/UserAvatar";
import { RouterLink } from "@/components/common/RouterLinks";
import { useAuth } from "@/contexts/AuthProvider";
import { useCommentLike } from "@/hooks/useComments";
import { RADIUS } from "@/theme";
import type { PostComment } from "@/types/post";
import { plural } from "@/utils/plural";
import { shortTimeAgo } from "@/utils/shortTimeAgo";
import { showApiError, showLoginRequired } from "@/utils/toasts";

export default function PostCommentCard({ comment }: { comment: PostComment }) {
  const { user } = useAuth();
  const like = useCommentLike(comment.postId);
  const isSaved = !comment.id.startsWith("temp-");
  const createdAt = new Date(comment.createdAt);
  const author =
    user?.id === comment.author.id
      ? ({ to: "/profile" } as const)
      : ({
          to: "/users/$userId",
          params: { userId: comment.author.id },
        } as const);

  const handleLike = () => {
    if (!user) return showLoginRequired("Log in to like comments");
    like.mutate(
      { commentId: comment.id, isLiked: !comment.isLikedByCurrentUser },
      { onError: (error) => showApiError(error, "Couldn't save your like") },
    );
  };

  return (
    <Box
      component="article"
      sx={{
        display: "flex",
        gap: 1.5,
        px: { xs: 2, sm: 3 },
        py: 1.5,
        borderTop: 1,
        borderColor: "divider",
      }}
    >
      <RouterLink
        {...author}
        aria-hidden
        tabIndex={-1}
        sx={{ alignSelf: "flex-start" }}
      >
        <UserAvatar
          id={comment.author.id}
          size={36}
          displayName={comment.author.displayName}
        />
      </RouterLink>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ display: "flex", alignItems: "baseline", gap: 1 }}>
          <RouterLink
            {...author}
            variant="subtitle1"
            noWrap
            sx={{ "&:hover": { textDecoration: "underline" } }}
          >
            {comment.author.displayName}
          </RouterLink>
          <Typography
            component="time"
            dateTime={comment.createdAt}
            title={format(createdAt, "PPpp")}
            variant="caption"
            sx={{ color: "text.secondary", flexShrink: 0 }}
          >
            {shortTimeAgo(createdAt)}
          </Typography>
        </Box>
        <Typography sx={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
          {comment.content}
        </Typography>
      </Box>

      <IconButton
        onClick={handleLike}
        disabled={!isSaved}
        aria-label={`${comment.isLikedByCurrentUser ? "Unlike" : "Like"} comment, ${plural(comment.reactionCount, "like")}`}
        aria-pressed={comment.isLikedByCurrentUser}
        color={comment.isLikedByCurrentUser ? "error" : "default"}
        sx={{
          alignSelf: "flex-start",
          mr: -1,
          gap: 0.5,
          minWidth: 40,
          height: 40,
          px: 1,
          borderRadius: RADIUS.pill,
          typography: "caption",
        }}
      >
        {comment.isLikedByCurrentUser ? (
          <Favorite fontSize="small" />
        ) : (
          <FavoriteBorder fontSize="small" />
        )}
        {comment.reactionCount > 0 && comment.reactionCount}
      </IconButton>
    </Box>
  );
}
