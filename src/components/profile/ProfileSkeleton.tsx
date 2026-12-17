import { Box, Card, CardContent, Skeleton } from "@mui/material";

export default function ProfileSkeleton() {
  return (
    <Card aria-busy="true" aria-label="Loading profile">
      <CardContent>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Skeleton variant="circular" width={48} height={48} />
          <Box sx={{ flex: 1 }}>
            <Skeleton variant="text" width="40%" />
            <Skeleton variant="text" width="25%" />
          </Box>
        </Box>
        <Skeleton variant="text" width="50%" sx={{ mx: "auto", mt: 3 }} />
      </CardContent>
    </Card>
  );
}
