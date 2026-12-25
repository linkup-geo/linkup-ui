import { Box } from "@mui/material";
import { onlineManager } from "@tanstack/react-query";
import { useSyncExternalStore } from "react";

/** Tells people why nothing loads; requests resume when the network is back. */
export default function OfflineNotice() {
  const isOnline = useSyncExternalStore(
    (onChange) => onlineManager.subscribe(onChange),
    () => onlineManager.isOnline(),
    () => true,
  );
  if (isOnline) return null;

  return (
    <Box
      role="status"
      sx={{
        position: "fixed",
        insetInline: 0,
        bottom: 0,
        zIndex: "snackbar",
        py: 1,
        pb: "calc(8px + env(safe-area-inset-bottom))",
        textAlign: "center",
        typography: "body2",
        bgcolor: "text.primary",
        color: "background.paper",
      }}
    >
      You're offline. We'll reconnect automatically.
    </Box>
  );
}
