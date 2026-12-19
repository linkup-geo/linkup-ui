import { Box } from "@mui/material";
import type { ReactNode } from "react";

/** The centred content column every page shares. Edge to edge on phones. */
export default function PageColumn({
  children,
  isSection = false,
}: {
  children: ReactNode;
  /** More content follows, so leave no space at the end. */
  isSection?: boolean;
}) {
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 640,
        mx: "auto",
        pb: isSection ? 0 : { xs: 10, sm: 4 },
        display: "flex",
        flexDirection: "column",
      }}
    >
      {children}
    </Box>
  );
}
