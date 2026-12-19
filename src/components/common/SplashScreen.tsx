import { Box } from "@mui/material";

import RouteLoader from "./RouteLoader";

/** Shown while a returning user's session is being restored. */
export default function SplashScreen() {
  return (
    <Box sx={{ minHeight: "100dvh", display: "grid", placeItems: "center" }}>
      <RouteLoader label="Loading LinkUp" />
    </Box>
  );
}
