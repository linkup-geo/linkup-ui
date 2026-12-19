import { Box } from "@mui/material";
import type { ReactNode } from "react";

import { RADIUS } from "@/theme";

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
        // Unlike "hidden", "clip" doesn't make this a scroll container.
        overflow: "clip",
      }}
    >
      {/* Rows have 16px above and below and 24px beside them. These 8px make
          the gaps equal in the rounded corners. */}
      <Box sx={{ py: { xs: 0, sm: 1 } }}>{children}</Box>
    </Box>
  );
}
