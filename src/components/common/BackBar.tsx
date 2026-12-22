import { ArrowBack } from "@mui/icons-material";
import { IconButton, Typography } from "@mui/material";
import { useCanGoBack, useRouter } from "@tanstack/react-router";

import StickyBar from "./StickyBar";

/** Goes back to the previous page, or to the feed for a directly opened link. */
export default function BackBar({ title }: { title: string }) {
  const router = useRouter();
  const canGoBack = useCanGoBack();

  return (
    <StickyBar>
      <IconButton
        aria-label="Back"
        onClick={() =>
          canGoBack ? router.history.back() : router.navigate({ to: "/" })
        }
        sx={{ ml: -1, color: "text.primary" }}
      >
        <ArrowBack />
      </IconButton>
      <Typography variant="h2" component="h1" noWrap sx={{ flex: 1, ml: 1 }}>
        {title}
      </Typography>
    </StickyBar>
  );
}
