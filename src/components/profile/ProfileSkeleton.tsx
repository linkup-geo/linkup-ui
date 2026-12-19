import { Box, Card, CardContent, Skeleton } from "@mui/material";

export default function ProfileSkeleton() {
  return (
    <Card
      aria-busy="true"
      aria-label="Loading profile"
      sx={{
        borderRadius: { xs: 0, sm: 2 },
        borderInlineWidth: { xs: 0, sm: "1px" },
      }}
    >
      <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Skeleton variant="circular" width={64} height={64} />
        <Box sx={{ flex: 1 }}>
          <Skeleton variant="text" width="40%" />
          <Skeleton variant="text" width="30%" />
        </Box>
      </CardContent>
    </Card>
  );
}
