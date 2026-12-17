import { Card, CardContent, Typography } from "@mui/material";

export default function PostsNotFound() {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent sx={{ p: 2 }}>
        <Typography
          variant="h6"
          sx={{
            color: "text.secondary",
            mb: 2,
          }}
        >
          No posts yet
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
          }}
        >
          Be the first to share something amazing!
        </Typography>
      </CardContent>
    </Card>
  );
}
