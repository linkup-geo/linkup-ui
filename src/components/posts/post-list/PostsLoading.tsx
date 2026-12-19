import { Box, Skeleton } from "@mui/material";

import Sheet from "@/components/common/Sheet";

export default function PostsLoading({
  cardNumber = 3,
}: {
  cardNumber?: number;
}) {
  return (
    <Box aria-busy="true" aria-label="Loading posts">
      <Sheet>
        {Array.from({ length: cardNumber }, (_, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              gap: 1.5,
              px: { xs: 2, sm: 3 },
              py: 2,
              borderTop: index ? 1 : 0,
              borderColor: "divider",
            }}
          >
            <Skeleton
              variant="circular"
              width={36}
              height={36}
              sx={{ flexShrink: 0 }}
            />
            <Box sx={{ flex: 1 }}>
              <Skeleton variant="text" width="35%" />
              <Skeleton variant="text" width="90%" />
              <Skeleton variant="text" width="70%" />
              <Skeleton variant="rounded" height={240} sx={{ mt: 1.5 }} />
            </Box>
          </Box>
        ))}
      </Sheet>
    </Box>
  );
}
