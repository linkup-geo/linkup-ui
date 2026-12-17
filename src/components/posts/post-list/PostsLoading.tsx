import { Box, Card, CardContent, Skeleton } from "@mui/material";

import { PostListFrame } from "./PostsList";

export default function PostsLoading({
  cardNumber = 3,
}: {
  cardNumber?: number;
}) {
  return (
    <Box aria-busy="true" aria-label="Loading posts">
      <PostListFrame>
        {Array.from({ length: cardNumber }, (_, index) => (
          <Card key={index}>
            <CardContent
              sx={{ display: "flex", gap: 1.5, px: { xs: 2, sm: 3 } }}
            >
              <Skeleton
                variant="circular"
                width={40}
                height={40}
                sx={{ flexShrink: 0 }}
              />
              <Box sx={{ flex: 1 }}>
                <Skeleton variant="text" width="35%" />
                <Skeleton variant="text" width="90%" />
                <Skeleton variant="text" width="70%" />
                <Skeleton
                  variant="rounded"
                  height={160}
                  sx={{ mt: 1.5, maxWidth: 360 }}
                />
              </Box>
            </CardContent>
          </Card>
        ))}
      </PostListFrame>
    </Box>
  );
}
