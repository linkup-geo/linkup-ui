import { Box, keyframes } from "@mui/material";

import { draw, drop } from "./routeAnimation";
import RouteDrawing from "./RouteDrawing";

const cycle = keyframes`
  0%, 80% { opacity: 1; }
  95%, 100% { opacity: 0; }
`;
const appear = keyframes`from { opacity: 0; } to { opacity: 1; }`;

const TIMING = "1.8s cubic-bezier(0.65, 0, 0.35, 1) infinite";

/** A route that draws itself to a pin. Quick loads end before it appears. */
export default function RouteLoader({ label }: { label: string }) {
  return (
    <Box
      role="status"
      aria-label={label}
      sx={{
        display: "flex",
        justifyContent: "center",
        py: 4,
        color: "primary.main",
        animation: `${appear} 200ms 300ms both`,
        "& .group": { animation: `${cycle} ${TIMING}` },
        "& .route": {
          strokeDasharray: 1,
          animation: `${draw} ${TIMING}`,
        },
        "& .pin": { animation: `${drop} ${TIMING}` },
        "@media (prefers-reduced-motion: reduce)": {
          "& .group, & .route, & .pin": { animation: "none" },
        },
      }}
    >
      <RouteDrawing />
    </Box>
  );
}
