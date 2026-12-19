import { Box } from "@mui/material";
import type { ReactNode } from "react";

import { HEADER_HEIGHT, RADIUS } from "@/theme";

import { BAR_HEIGHT, stickTo, STICKY } from "./sticky";

/**
 * A white surface for lists, placed right after a `StickyBar`. Its rounded top
 * scrolls away with the content. Edge to edge on phones.
 */
export default function Sheet({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{
        position: "relative",
        bgcolor: "background.paper",
        borderStyle: "solid",
        borderWidth: { xs: "1px 0", sm: 1 },
        borderColor: "divider",
        borderRadius: { xs: 0, sm: RADIUS.surface },
        // Unlike "hidden", "clip" lets the line below stick to the window.
        overflow: "clip",
        // Separates the bar from the content that scrolls under it. Unseen at
        // first, when it lies on the sheet's own top border, and while the bar
        // is hidden, when it lies on the header's.
        "&::before": {
          [STICKY]: {
            content: '""',
            ...stickTo(HEADER_HEIGHT.sm + BAR_HEIGHT),
            display: "block",
            height: "1px",
            mb: "-1px",
            zIndex: 2,
            bgcolor: "divider",
          },
        },
      }}
    >
      {/* Rows have 16px above and below and 24px beside them. These 8px make
          the gaps equal in the rounded corners. */}
      <Box sx={{ py: { xs: 0, sm: 1 } }}>{children}</Box>
    </Box>
  );
}
