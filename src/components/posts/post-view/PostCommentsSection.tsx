import { ChatBubbleOutlineOutlined } from "@mui/icons-material";
import { Box, Skeleton, Typography } from "@mui/material";
import { useLocation } from "@tanstack/react-router";

import { RouterButton } from "@/components/common/RouterLinks";
import StatusPage from "@/components/common/StatusPage";
import { useAuth } from "@/contexts/AuthProvider";
import { useComments } from "@/hooks/useComments";

import CommentInput from "./CommentInput";
import PostCommentCard from "./PostCommentCard";

export default function PostCommentsSection({ postId }: { postId: string }) {
  const { user } = useAuth();
  const location = useLocation();
  const { data: comments, isPending, isError } = useComments(postId);

  return (
    <Box
      component="section"
      aria-label="Comments"
      sx={{ px: { xs: 2, sm: 0 }, pb: 4 }}
    >
      <Typography
        variant="h6"
        component="h2"
        sx={{ mt: { xs: 2, md: 0 }, mb: 1 }}
      >
        Comments
      </Typography>

      {user ? (
        <CommentInput postId={postId} user={user} />
      ) : (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            p: 2,
            mb: 2,
            borderRadius: 2,
            bgcolor: "action.hover",
          }}
        >
          <Typography variant="body2">
            Log in to join the conversation.
          </Typography>
          <RouterButton
            to="/login"
            search={{ redirect: location.href }}
            size="small"
            variant="contained"
          >
            Log in
          </RouterButton>
        </Box>
      )}

      {isPending ? (
        Array.from({ length: 3 }, (_, i) => (
          <Skeleton key={i} variant="rounded" height={64} sx={{ my: 1.5 }} />
        ))
      ) : isError ? (
        <Typography sx={{ color: "error.main", py: 2 }}>
          Couldn't load the comments.
        </Typography>
      ) : comments.length === 0 ? (
        <StatusPage
          icon={<ChatBubbleOutlineOutlined />}
          title="No comments yet"
          description={user ? "Start the conversation." : undefined}
        />
      ) : (
        comments.map((comment) => (
          <PostCommentCard key={comment.id} comment={comment} />
        ))
      )}
    </Box>
  );
}
