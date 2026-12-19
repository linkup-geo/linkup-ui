import { Box } from "@mui/material";
import type { ReactNode } from "react";

import { HEADER_HEIGHT } from "@/theme";

import { BAR_HEIGHT, STICKY } from "./sticky";

/**
 * The strip above a `Sheet` (filters, a back button, a search field). It stays
 * below the header while the sheet scrolls under it.
 */
export default function StickyBar({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        height: BAR_HEIGHT,
        px: { xs: 2, sm: 0 },
        zIndex: 3,
        bgcolor: "background.default",
        [STICKY]: { position: "sticky", top: HEADER_HEIGHT.sm },
      }}
    >
      {children}
    </Box>
  );
}
