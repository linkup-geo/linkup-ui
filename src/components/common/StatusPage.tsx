import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";

type StatusPageProps = {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
};

/** A centered message for empty, not-found and error states. */
export default function StatusPage({
  icon,
  title,
  description,
  action,
}: StatusPageProps) {
  return (
    <Box
      sx={{
        flexGrow: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        gap: 1.5,
        px: 3,
        py: 8,
      }}
    >
      <Box sx={{ color: "text.disabled", "& svg": { fontSize: 56 } }}>
        {icon}
      </Box>
      <Typography variant="h6" component="h1">
        {title}
      </Typography>
      {description && (
        <Typography sx={{ color: "text.secondary", maxWidth: 420 }}>
          {description}
        </Typography>
      )}
      {action && <Box sx={{ mt: 1 }}>{action}</Box>}
    </Box>
  );
}
