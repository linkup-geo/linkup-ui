import { Box } from "@mui/material";
import type { ReactNode } from "react";

import type { Post } from "@/types/post";

import PostCard from "./PostCard";

/** Cards joined into one rounded block, separated by dividers. */
export function PostListFrame({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{
        border: 1,
        borderColor: "divider",
        borderRadius: { xs: 0, sm: 4 },
        borderLeftWidth: { xs: 0, sm: 1 },
        borderRightWidth: { xs: 0, sm: 1 },
        overflow: "hidden",
        "& > .MuiCard-root": { border: 0, borderRadius: 0, boxShadow: "none" },
        "& > .MuiCard-root + .MuiCard-root": {
          borderTop: 1,
          borderColor: "divider",
        },
      }}
    >
      {children}
    </Box>
  );
}

export default function PostsList({ posts }: { posts: Post[] }) {
  return (
    <PostListFrame>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </PostListFrame>
  );
}
