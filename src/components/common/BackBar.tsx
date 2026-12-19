"use client";

import { ArrowBack } from "@mui/icons-material";
import { IconButton, Typography } from "@mui/material";
import { useRouter } from "next/navigation";

import StickyBar from "./StickyBar";

/** Whether the previous page in this tab's history belongs to the app. */
const canGoBack = () =>
  // Older browsers can't tell whose page it is.
  (window.navigation as Navigation | undefined)?.canGoBack ??
  window.history.length > 1;

/** Goes back to the previous page, or to the feed for a directly opened link. */
export default function BackBar({ title }: { title: string }) {
  const router = useRouter();

  return (
    <StickyBar>
      <IconButton
        aria-label="Back"
        onClick={() => (canGoBack() ? router.back() : router.push("/"))}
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
