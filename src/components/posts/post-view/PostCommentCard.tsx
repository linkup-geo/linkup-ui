import { Favorite, FavoriteBorder } from "@mui/icons-material";
import { Box, Card, CardContent, IconButton, Typography } from "@mui/material";
import { Link } from "@tanstack/react-router";
import { formatDistanceToNow } from "date-fns";

import UserAvatar from "@/components/auth/UserAvatar";
import { useAuth } from "@/contexts/AuthProvider";
import { useCommentLike } from "@/hooks/useComments";
import type { PostComment } from "@/types/post";
import { showApiError, showLoginRequired } from "@/utils/toasts";

export default function PostCommentCard({ comment }: { comment: PostComment }) {
  const { user } = useAuth();
  const like = useCommentLike(comment.postId);
  const isSaved = !comment.id.startsWith("temp-");

  const handleLike = () => {
    if (!user) return showLoginRequired("Log in to like comments");
    like.mutate(
      { commentId: comment.id, isLiked: !comment.isLikedByCurrentUser },
      { onError: (error) => showApiError(error, "Couldn't save your like") },
    );
  };

  return (
    <Card
      variant="outlined"
      sx={{
        my: 1.5,
        borderRadius: 2,
        boxShadow: "none",
        backgroundColor: "background.paper",
      }}
    >
      <CardContent sx={{ display: "flex", gap: 1.5, p: 1.5 }}>
        <Link
          to={user?.id === comment.author.id ? "/profile" : "/users/$userId"}
          params={
            user?.id === comment.author.id
              ? undefined
              : { userId: comment.author.id }
          }
        >
          <UserAvatar
            id={comment.author.id}
            size={32}
            displayName={comment.author.displayName}
          />
        </Link>

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box sx={{ display: "flex", alignItems: "flex-start" }}>
            <Box sx={{ flex: 1 }}>
              <Link
                to={
                  user?.id === comment.author.id ? "/profile" : "/users/$userId"
                }
                params={
                  user?.id === comment.author.id
                    ? undefined
                    : { userId: comment.author.id }
                }
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <Typography
                  component="span"
                  variant="subtitle2"
                  noWrap
                  sx={{
                    fontWeight: 600,
                    mr: 0.5,
                  }}
                >
                  {comment.author.displayName}
                </Typography>
              </Link>

              <Typography
                component="span"
                sx={{
                  fontSize: "14px",
                  lineHeight: 1.4,
                  wordBreak: "break-word",
                }}
              >
                {comment.content}
              </Typography>
            </Box>

            <IconButton
              onClick={handleLike}
              disabled={!isSaved}
              aria-label={
                comment.isLikedByCurrentUser ? "Unlike comment" : "Like comment"
              }
              aria-pressed={comment.isLikedByCurrentUser}
              color={comment.isLikedByCurrentUser ? "error" : "default"}
              size="small"
              sx={{ ml: 1 }}
            >
              {comment.isLikedByCurrentUser ? (
                <Favorite fontSize="small" />
              ) : (
                <FavoriteBorder fontSize="small" />
              )}
            </IconButton>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 0.5 }}>
            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
              }}
            >
              {formatDistanceToNow(new Date(comment.createdAt), {
                addSuffix: true,
              })}
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
              }}
            >
              {comment.reactionCount}{" "}
              {comment.reactionCount === 1 ? "like" : "likes"}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
