import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";

type StatusPageProps = {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  /** Fill the window, for use outside the page layout. */
  fullScreen?: boolean;
};

/** A centered message for empty, not-found and error states. */
export default function StatusPage({
  icon,
  title,
  description,
  action,
  fullScreen = false,
}: StatusPageProps) {
  return (
    <Box
      sx={{
        flexGrow: 1,
        minHeight: fullScreen ? "100dvh" : undefined,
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
      <Box sx={{ color: "text.disabled", "& svg": { fontSize: 48 } }}>
        {icon}
      </Box>
      <Typography variant="h2" component="p">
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
