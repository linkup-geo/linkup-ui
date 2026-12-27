import { Box } from "@mui/material";
import type { ReactNode } from "react";

/**
 * The strip above a `Sheet`: filters, a back button or a search field. It
 * scrolls away with the page.
 */
export default function TopBar({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        height: 68,
        px: { xs: 2, sm: 0 },
      }}
    >
      {children}
    </Box>
  );
}
