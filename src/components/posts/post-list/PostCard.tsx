import {
  ChatBubbleOutlineOutlined,
  Edit,
  Favorite,
  FavoriteBorder,
  PlaceOutlined,
} from "@mui/icons-material";
import {
  Box,
  Card,
  CardContent,
  IconButton,
  type SxProps,
  type Theme,
  Typography,
} from "@mui/material";
import { format, formatDistanceToNow } from "date-fns";
import { memo } from "react";

import UserAvatar from "@/components/auth/UserAvatar";
import { RouterIconButton, RouterLink } from "@/components/common/RouterLinks";
import { useAuth } from "@/contexts/AuthProvider";
import { usePostLike } from "@/hooks/usePostLike";
import type { Post } from "@/types/post";
import { showApiError, showLoginRequired } from "@/utils/toasts";

import PostPhotos from "./PostPhotos";

type PostCardProps = {
  post: Post;
  /** Make the whole card a link to the post page. */
  linkToPost?: boolean;
  sx?: SxProps<Theme>;
};

// Interactive parts sit above the card-wide link so they keep working.
const ABOVE_LINK = { position: "relative", zIndex: 1 } as const;

function PostCard({ post, linkToPost = true, sx }: PostCardProps) {
  const { user } = useAuth();
  const like = usePostLike();
  const isOwn = user?.id === post.author.id;
  const author = isOwn
    ? ({ to: "/profile" } as const)
    : ({ to: "/users/$userId", params: { userId: post.author.id } } as const);

  const handleLike = () => {
    if (!user) return showLoginRequired("Log in to like posts");
    like.mutate(
      { postId: post.id, isLiked: !post.isLikedByCurrentUser },
      { onError: (error) => showApiError(error, "Couldn't save your like") },
    );
  };

  return (
    <Card
      component="article"
      sx={{
        position: "relative",
        "&:hover": linkToPost ? { bgcolor: "action.hover" } : undefined,
        ...sx,
      }}
    >
      {linkToPost && (
        <RouterLink
          to="/posts/$postId"
          params={{ postId: post.id }}
          aria-label={`Open post by ${post.author.displayName}`}
          sx={{ position: "absolute", inset: 0 }}
        />
      )}

      <CardContent
        sx={{ display: "flex", gap: 1.5, px: { xs: 2, sm: 3 }, pb: 1 }}
      >
        <RouterLink {...author} aria-hidden tabIndex={-1} sx={ABOVE_LINK}>
          <UserAvatar
            id={post.author.id}
            size={40}
            displayName={post.author.displayName}
          />
        </RouterLink>

        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "baseline",
              gap: 0.75,
              minWidth: 0,
            }}
          >
            <RouterLink
              {...author}
              variant="subtitle2"
              noWrap
              sx={{
                ...ABOVE_LINK,
                fontWeight: 600,
                color: "text.primary",
                textDecoration: "none",
                "&:hover": { textDecoration: "underline" },
              }}
            >
              {post.author.displayName}
            </RouterLink>
            <Typography
              component="time"
              dateTime={post.createdAt}
              title={format(new Date(post.createdAt), "PPpp")}
              variant="caption"
              sx={{ color: "text.secondary", flexShrink: 0 }}
            >
              {formatDistanceToNow(new Date(post.createdAt), {
                addSuffix: true,
              })}
            </Typography>
          </Box>

          {post.address && post.latitude != null && post.longitude != null && (
            <RouterLink
              to="/locations"
              search={{
                latitude: post.latitude,
                longitude: post.longitude,
                radius: 0.1,
              }}
              variant="caption"
              noWrap
              sx={{
                ...ABOVE_LINK,
                display: "flex",
                alignItems: "center",
                gap: 0.25,
                width: "fit-content",
                maxWidth: "100%",
                color: "text.secondary",
                textDecoration: "none",
                "&:hover": { color: "primary.main" },
              }}
            >
              <PlaceOutlined sx={{ fontSize: 14 }} />
              {post.address}
            </RouterLink>
          )}

          <Typography
            variant="body2"
            sx={{ mt: 0.75, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}
          >
            {post.content}
          </Typography>

          {post.photos.length > 0 && (
            <Box sx={{ ...ABOVE_LINK, mt: 1.5 }}>
              <PostPhotos photos={post.photos} />
            </Box>
          )}

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              mt: 1,
              ml: -1,
            }}
          >
            <IconButton
              size="small"
              onClick={handleLike}
              color={post.isLikedByCurrentUser ? "error" : "default"}
              aria-label={post.isLikedByCurrentUser ? "Unlike" : "Like"}
              aria-pressed={post.isLikedByCurrentUser}
              sx={ABOVE_LINK}
            >
              {post.isLikedByCurrentUser ? (
                <Favorite fontSize="small" />
              ) : (
                <FavoriteBorder fontSize="small" />
              )}
            </IconButton>
            <Typography
              variant="caption"
              sx={{ color: "text.secondary", minWidth: 16 }}
            >
              {post.reactionCount}
            </Typography>

            <RouterIconButton
              to="/posts/$postId"
              params={{ postId: post.id }}
              size="small"
              aria-label={`${post.commentCount} ${post.commentCount === 1 ? "comment" : "comments"}`}
              sx={{ ...ABOVE_LINK, ml: 1 }}
            >
              <ChatBubbleOutlineOutlined fontSize="small" />
            </RouterIconButton>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              {post.commentCount}
            </Typography>

            {isOwn && (
              <RouterIconButton
                to="/edit-post/$postId"
                params={{ postId: post.id }}
                size="small"
                aria-label="Edit post"
                sx={{ ...ABOVE_LINK, ml: "auto" }}
              >
                <Edit fontSize="small" />
              </RouterIconButton>
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export default memo(PostCard);
