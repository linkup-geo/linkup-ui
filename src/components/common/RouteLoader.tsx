import { Box, keyframes } from "@mui/material";

const ROUTE = "M10 40 C 22 8, 42 52, 62 26";

const draw = keyframes`
  0% { stroke-dashoffset: 1; }
  45%, 100% { stroke-dashoffset: 0; }
`;
const drop = keyframes`
  0%, 38% { opacity: 0; transform: translateY(-8px); }
  52%, 100% { opacity: 1; transform: none; }
`;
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
      <svg width="88" height="56" viewBox="0 0 80 52" fill="none" aria-hidden>
        <g className="group">
          <circle cx="10" cy="40" r="4" fill="currentColor" />
          <path
            className="route"
            d={ROUTE}
            pathLength={1}
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <g className="pin">
            <path
              d="M62 28c-6-6.500-9-10.500-9-15a9 9 0 0 1 18 0c0 4.500-3 8.500-9 15z"
              fill="currentColor"
            />
            <circle cx="62" cy="13" r="3.200" fill="#fff" />
          </g>
        </g>
      </svg>
    </Box>
  );
}
