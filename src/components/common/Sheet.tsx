import { Box } from "@mui/material";
import type { ReactNode } from "react";

import { HEADER_HEIGHT, RADIUS } from "@/theme";

import { BAR_HEIGHT, STICKY } from "./sticky";

/**
 * A white surface for lists, placed right after a `StickyBar`. Its rounded top
 * corners stay in view while the content scrolls under them. Edge to edge on
 * phones.
 */
export default function Sheet({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{
        position: "relative",
        bgcolor: "background.paper",
        border: 1,
        borderColor: "divider",
        borderInlineWidth: { xs: 0, sm: "1px" },
        // From tablets up, the top edge is drawn by the cap below.
        borderTopWidth: { xs: "1px", sm: 0 },
        borderRadius: { xs: 0, sm: `0 0 ${RADIUS.surface} ${RADIUS.surface}` },
        // Unlike "hidden", "clip" lets the cap stick to the window.
        overflow: "clip",
        overflowClipMargin: "1px",
      }}
    >
      <Box
        aria-hidden
        sx={{
          display: { xs: "none", sm: "block" },
          height: RADIUS.surface,
          mb: `-${RADIUS.surface}`,
          mx: "-1px",
          position: "relative",
          zIndex: 2,
          overflow: "hidden",
          pointerEvents: "none",
          [STICKY]: {
            position: "sticky",
            top: HEADER_HEIGHT.sm + BAR_HEIGHT,
          },
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            height: `calc(2 * ${RADIUS.surface})`,
            border: 1,
            borderColor: "divider",
            borderRadius: RADIUS.surface,
            // Paints the page colour outside the rounded corners.
            boxShadow: (theme) =>
              `0 0 0 ${RADIUS.surface} ${theme.palette.background.default}`,
          },
        }}
      />
      {children}
    </Box>
  );
}
