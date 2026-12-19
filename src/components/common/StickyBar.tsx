import { Box, type Theme } from "@mui/material";
import { type ReactNode, useEffect } from "react";
import { useInView } from "react-intersection-observer";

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
 * The look of a bar with content under it: a second row of the header, with a
 * line from one window edge to the other. Shadows paint the full width because,
 * unlike a wide element, they can't make the page scroll sideways.
 */
const STUCK = {
  bgcolor: "background.paper",
  boxShadow: ({ palette }: Theme) =>
    `0 0 0 100vmax ${palette.background.paper}`,
  clipPath: "inset(0 -100vmax -1px)",
  "&::after": {
    content: '""',
    position: "absolute",
    insetInline: 0,
    top: "100%",
    height: "1px",
    bgcolor: "divider",
    boxShadow: ({ palette }: Theme) => `0 0 0 100vmax ${palette.divider}`,
    clipPath: "inset(0 -100vmax)",
  },
} as const;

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

  // The marker keeps the bar's own place; once it is under the header, the bar
  // has left that place and sticks.
  const { ref: markerRef, inView } = useInView({
    rootMargin: `-${HEADER_HEIGHT.sm}px 0px 0px`,
    initialInView: true,
  });

  return (
    <>
      <Box ref={markerRef} aria-hidden sx={{ height: "1px", mb: "-1px" }} />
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
          [STICKY]: { ...stickTo(HEADER_HEIGHT.sm), ...(!inView && STUCK) },
        }}
      >
        {children}
      </Box>
    </>
  );
}
