import { ChatBubbleOutlineOutlined } from "@mui/icons-material";
import { Box, Skeleton, Typography } from "@mui/material";
import { usePathname } from "next/navigation";

import { RouterButton } from "@/components/common/RouterLinks";
import StatusPage from "@/components/common/StatusPage";
import { useAuth } from "@/contexts/AuthProvider";
import { useComments } from "@/hooks/useComments";
import { loginHref } from "@/utils/links";

import CommentInput from "./CommentInput";
import PostCommentCard from "./PostCommentCard";

export default function PostCommentsSection({ postId }: { postId: string }) {
  const { user } = useAuth();
  const pathname = usePathname();
  const { data: comments, isPending, isError } = useComments(postId);

  return (
    <Box component="section" aria-label="Comments">
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          px: { xs: 2, sm: 3 },
          py: 1.5,
          borderTop: 1,
          borderColor: "divider",
        }}
      >
        {user ? (
          <CommentInput postId={postId} user={user} />
        ) : (
          <>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Log in to join the conversation.
            </Typography>
            <RouterButton
              href={loginHref(pathname)}
              size="small"
              variant="contained"
              sx={{ flexShrink: 0 }}
            >
              Log in
            </RouterButton>
          </>
        )}
      </Box>

      {isPending ? (
        Array.from({ length: 3 }, (_, i) => (
          <Skeleton
            key={i}
            variant="rounded"
            height={44}
            sx={{ mx: { xs: 2, sm: 3 }, my: 1.5 }}
          />
        ))
      ) : isError ? (
        <Typography sx={{ color: "error.main", px: { xs: 2, sm: 3 }, pb: 2 }}>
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
