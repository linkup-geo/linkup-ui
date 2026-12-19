import { Box, Skeleton } from "@mui/material";

export default function UsersLoading({ cardCount }: { cardCount: number }) {
  return Array.from({ length: cardCount }, (_, i) => (
    <Box
      key={i}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        px: { xs: 2, sm: 3 },
        py: 1.5,
      }}
    >
      <Skeleton variant="circular" width={36} height={36} />
      <Box sx={{ flex: 1 }}>
        <Skeleton variant="text" width="40%" />
        <Skeleton variant="text" width="25%" />
      </Box>
      <Skeleton variant="rounded" width={104} height={36} />
    </Box>
  ));
}
