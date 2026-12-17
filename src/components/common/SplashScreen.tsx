import { Box, CircularProgress, Typography } from "@mui/material";

import logo from "@/assets/logo.svg";

/** Shown while the session is being restored on first load. */
export default function SplashScreen() {
  return (
    <Box
      role="status"
      aria-label="Loading LinkUp"
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <Box component="img" src={logo} alt="" sx={{ height: 48 }} />
        <Typography variant="h4" component="span" sx={{ fontWeight: 700 }}>
          LinkUp
        </Typography>
      </Box>
      <CircularProgress size={28} />
    </Box>
  );
}
