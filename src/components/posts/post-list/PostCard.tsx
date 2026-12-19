import {
  ChatBubbleOutlineOutlined,
  EditOutlined,
  Favorite,
  FavoriteBorder,
  PlaceOutlined,
} from "@mui/icons-material";
import { Box, IconButton, Typography } from "@mui/material";
import { format } from "date-fns";
import { memo } from "react";

import UserAvatar from "@/components/auth/UserAvatar";
import { RouterIconButton, RouterLink } from "@/components/common/RouterLinks";
import { useAuth } from "@/contexts/AuthProvider";
import { usePostLike } from "@/hooks/usePostLike";
import { RADIUS } from "@/theme";
import type { Post } from "@/types/post";
import { plural } from "@/utils/plural";
import { shortTimeAgo } from "@/utils/shortTimeAgo";
import { showApiError, showLoginRequired } from "@/utils/toasts";

import PostPhotos from "./PostPhotos";

type PostCardProps = {
  post: Post;
  /** Make the whole card a link to the post page. */
  linkToPost?: boolean;
  /** The first card has no divider, and its photo loads with priority. */
  isFirst?: boolean;
};

// Interactive parts sit above the card-wide link so they keep working.
const ABOVE_LINK = { position: "relative", zIndex: 1 } as const;

const ELLIPSIS = {
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
} as const;

const ACTION = {
  ...ABOVE_LINK,
  gap: 0.75,
  minWidth: 40,
  height: 40,
  px: 1,
  borderRadius: RADIUS.pill,
  typography: "caption",
} as const;

function PostCard({ post, linkToPost = true, isFirst = false }: PostCardProps) {
  const { user } = useAuth();
  const like = usePostLike();
  const isOwn = user?.id === post.author.id;
  const createdAt = new Date(post.createdAt);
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
    <Box
      component="article"
      sx={{
        position: "relative",
        display: "flex",
        gap: 1.5,
        px: { xs: 2, sm: 3 },
        pt: 2,
        pb: 1,
        borderTop: isFirst ? 0 : 1,
        borderColor: "divider",
      }}
    >
      {linkToPost && (
        <RouterLink
          to="/posts/$postId"
          params={{ postId: post.id }}
          aria-label={`Open post by ${post.author.displayName}`}
          sx={{
            position: "absolute",
            inset: 0,
            "&:focus-visible": { outlineOffset: -4, borderRadius: 1 },
          }}
        />
      )}

      <RouterLink
        {...author}
        aria-hidden
        tabIndex={-1}
        sx={{ ...ABOVE_LINK, alignSelf: "flex-start" }}
      >
        <UserAvatar
          id={post.author.id}
          size={36}
          displayName={post.author.displayName}
        />
      </RouterLink>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ display: "flex", alignItems: "baseline", gap: 1 }}>
          <RouterLink
            {...author}
            variant="subtitle1"
            noWrap
            sx={{ ...ABOVE_LINK, "&:hover": { textDecoration: "underline" } }}
          >
            {post.author.displayName}
          </RouterLink>
          <Typography
            component="time"
            dateTime={post.createdAt}
            title={format(createdAt, "PPpp")}
            variant="caption"
            sx={{ color: "text.secondary", flexShrink: 0 }}
          >
            {shortTimeAgo(createdAt)}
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
            title={post.address}
            sx={{
              ...ABOVE_LINK,
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              width: "fit-content",
              maxWidth: "100%",
              color: "text.secondary",
              "&:hover": { textDecoration: "underline" },
            }}
          >
            <PlaceOutlined sx={{ fontSize: 14, ml: "-2px" }} />
            <Box component="span" sx={{ minWidth: 0, ...ELLIPSIS }}>
              {post.address}
            </Box>
          </RouterLink>
        )}

        <Typography
          sx={{ mt: 0.5, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}
        >
          {post.content}
        </Typography>

        {post.photos.length > 0 && (
          <Box sx={{ ...ABOVE_LINK, mt: 1.5 }}>
            <PostPhotos photos={post.photos} isPriority={isFirst} />
          </Box>
        )}

        <Box sx={{ display: "flex", alignItems: "center", mt: 0.5, ml: -1 }}>
          <IconButton
            onClick={handleLike}
            color={post.isLikedByCurrentUser ? "error" : "default"}
            aria-label={`${post.isLikedByCurrentUser ? "Unlike" : "Like"}, ${plural(post.reactionCount, "like")}`}
            aria-pressed={post.isLikedByCurrentUser}
            sx={ACTION}
          >
            {post.isLikedByCurrentUser ? (
              <Favorite fontSize="small" />
            ) : (
              <FavoriteBorder fontSize="small" />
            )}
            {post.reactionCount}
          </IconButton>

          <RouterIconButton
            to="/posts/$postId"
            params={{ postId: post.id }}
            aria-label={plural(post.commentCount, "comment")}
            sx={ACTION}
          >
            <ChatBubbleOutlineOutlined fontSize="small" />
            {post.commentCount}
          </RouterIconButton>

          {isOwn && (
            <RouterIconButton
              to="/edit-post/$postId"
              params={{ postId: post.id }}
              aria-label="Edit post"
              sx={{ ...ACTION, ml: "auto", mr: -1 }}
            >
              <EditOutlined fontSize="small" />
            </RouterIconButton>
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default memo(PostCard);
