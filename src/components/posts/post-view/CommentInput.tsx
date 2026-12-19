import { Send } from "@mui/icons-material";
import { Box, IconButton, TextField } from "@mui/material";
import { type FormEvent, useState } from "react";

import UserAvatar from "@/components/auth/UserAvatar";
import { useCreateComment } from "@/hooks/useComments";
import type { CurrentUser } from "@/types/user";
import { showApiError } from "@/utils/toasts";

type CommentInputProps = {
  postId: string;
  user: CurrentUser;
};

export default function CommentInput({ postId, user }: CommentInputProps) {
  const [text, setText] = useState("");
  const createComment = useCreateComment(postId, {
    id: user.id,
    displayName: user.displayName,
  });

  const submit = (event?: FormEvent) => {
    event?.preventDefault();
    const content = text.trim();
    if (!content) return;
    setText("");
    createComment.mutate(content, {
      onError: (error) => {
        setText(content);
        showApiError(error, "Couldn't post your comment");
      },
    });
  };

  return (
    <Box
      component="form"
      method="post"
      onSubmit={submit}
      sx={{ display: "flex", flex: 1, gap: 1.5, alignItems: "center" }}
    >
      <UserAvatar id={user.id} size={36} displayName={user.displayName} />
      <TextField
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          // Enter sends, Shift+Enter adds a line.
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            submit();
          }
        }}
        placeholder="Write a comment…"
        size="small"
        fullWidth
        multiline
        maxRows={4}
        slotProps={{ htmlInput: { "aria-label": "Write a comment" } }}
      />
      <IconButton
        edge="end"
        type="submit"
        color="primary"
        aria-label="Send comment"
        disabled={!text.trim()}
      >
        <Send />
      </IconButton>
    </Box>
  );
}
