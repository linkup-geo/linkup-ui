import { Box } from "@mui/material";
import type { ReactNode } from "react";

import { HEADER_HEIGHT, RADIUS } from "@/theme";

import { BAR_HEIGHT, stickTo, STICKY } from "./sticky";

/** Lies over the content without catching clicks. Phones have no outline. */
const OUTLINE = {
  display: { xs: "none", sm: "block" },
  position: "absolute",
  insetInline: 0,
  zIndex: 2,
  pointerEvents: "none",
} as const;

/**
 * A white surface for lists, placed right after a `StickyBar`. Its rounded top
 * corners stay in view while the content scrolls under them. Edge to edge on
 * phones.
 *
 * The top corners and the sides are one line, drawn by one element. Separate
 * ones round to different pixels when the browser is zoomed to 110% or 125%,
 * and the line looks thicker where they meet.
 */
export default function Sheet({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{
        position: "relative",
        bgcolor: "background.paper",
        borderStyle: "solid",
        borderWidth: { xs: "1px 0", sm: 0 },
        borderColor: "divider",
        borderRadius: { xs: 0, sm: RADIUS.surface },
        // Unlike "hidden", "clip" lets the corners stick to the window.
        overflow: "clip",
      }}
    >
      <Box
        aria-hidden
        sx={{ ...OUTLINE, top: 0, bottom: RADIUS.surface, overflow: "clip" }}
      >
        <Box
          sx={{
            height: "100%",
            [STICKY]: {
              ...stickTo(HEADER_HEIGHT.sm + BAR_HEIGHT),
              height: RADIUS.surface,
            },
            "&::before": {
              content: '""',
              position: "absolute",
              insetInline: 0,
              top: 0,
              // Longer than any window; the parent cuts it off.
              height: "max(100%, 200vh)",
              border: 1,
              borderBottom: 0,
              borderColor: "divider",
              borderRadius: `${RADIUS.surface} ${RADIUS.surface} 0 0`,
              // Paints the page colour outside the rounded corners.
              boxShadow: (theme) =>
                `0 0 0 ${RADIUS.surface} ${theme.palette.background.default}`,
            },
          }}
        />
      </Box>
      <Box
        aria-hidden
        sx={{
          ...OUTLINE,
          bottom: 0,
          // Overlaps the sides by 1px, or zoomed pages show a gap there.
          height: `calc(${RADIUS.surface} + 1px)`,
          border: 1,
          borderTop: 0,
          borderColor: "divider",
          borderRadius: `0 0 ${RADIUS.surface} ${RADIUS.surface}`,
        }}
      />
      {/* Rows have 16px above and below and 24px beside them. These 8px make
          the gaps equal in the rounded corners. */}
      <Box sx={{ py: { xs: 0, sm: 1 } }}>{children}</Box>
    </Box>
  );
}
