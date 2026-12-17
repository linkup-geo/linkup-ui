import { Box, Card, CardContent, Typography } from "@mui/material";
import type { ReactNode } from "react";

/** The centered card used by the login, register and account pages. */
export default function AuthCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Box
      sx={{
        flexGrow: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        py: 4,
      }}
    >
      <Card sx={{ maxWidth: 420, width: "100%" }}>
        <CardContent
          sx={{ display: "flex", flexDirection: "column", gap: 2, p: 3 }}
        >
          <Typography variant="h4" component="h1" align="center">
            {title}
          </Typography>
          {children}
        </CardContent>
      </Card>
    </Box>
  );
}
