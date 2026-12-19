import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";
import { useInView } from "react-intersection-observer";

import { draw, drop } from "@/components/common/routeAnimation";
import RouteDrawing from "@/components/common/RouteDrawing";

type FeedEndProps = {
  title: string;
  description?: string;
  action?: ReactNode;
};

const TIMING = "1.8s cubic-bezier(0.65, 0, 0.35, 1) both";

/** Closes a feed: the loader's route draws one last time and the pin stays. */
export default function FeedEnd({ title, description, action }: FeedEndProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  // Until it is seen, the animation waits at its first frame.
  const playState = inView ? "running" : "paused";

  return (
    <Box
      ref={ref}
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        px: 2,
        py: 4,
        color: "primary.main",
        "& .route": {
          strokeDasharray: 1,
          animation: `${draw} ${TIMING} ${playState}`,
        },
        "& .pin": { animation: `${drop} ${TIMING} ${playState}` },
        "@media (prefers-reduced-motion: reduce)": {
          "& .route, & .pin": { animation: "none" },
        },
      }}
    >
      <RouteDrawing />
      <Typography variant="subtitle1" sx={{ mt: 1, color: "text.primary" }}>
        {title}
      </Typography>
      {description && (
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {description}
        </Typography>
      )}
      {action && <Box sx={{ mt: 1 }}>{action}</Box>}
    </Box>
  );
}
