import { Box } from "@mui/material";
import { type ReactNode, useEffect } from "react";

import { useScrollDirection } from "@/hooks/useScrollDirection";
import { HEADER_HEIGHT } from "@/theme";

import { BAR_HEIGHT, setBarHidden, stickTo, STICKY } from "./sticky";

type StickyBarProps = {
  children: ReactNode;
  /** Make room while reading: hide on scroll down, return on scroll up. */
  hideOnScroll?: boolean;
};

const followScroll = (direction: "up" | "down") =>
  setBarHidden(direction === "down");

/**
 * The strip above a `Sheet` (filters, a back button, a search field). It stays
 * below the header while the sheet scrolls under it.
 */
export default function StickyBar({
  children,
  hideOnScroll = false,
}: StickyBarProps) {
  useScrollDirection(hideOnScroll ? followScroll : undefined);
  useEffect(() => () => setBarHidden(false), []);

  return (
    <Box
      // Keyboard focus must never land on a hidden control.
      onFocus={() => setBarHidden(false)}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        height: BAR_HEIGHT,
        px: { xs: 2, sm: 0 },
        zIndex: 3,
        bgcolor: "background.default",
        [STICKY]: stickTo(HEADER_HEIGHT.sm),
      }}
    >
      {children}
    </Box>
  );
}
