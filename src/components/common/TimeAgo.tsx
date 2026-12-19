import { Typography } from "@mui/material";
import { format } from "date-fns";

import { useStarted } from "@/hooks/useStarted";
import { shortTimeAgo } from "@/utils/shortTimeAgo";

/** A compact age with the full date in a tooltip. */
export default function TimeAgo({ date }: { date: string }) {
  // The server doesn't know the reader's time zone.
  const isStarted = useStarted();

  return (
    <Typography
      component="time"
      dateTime={date}
      title={isStarted ? format(new Date(date), "PPpp") : undefined}
      variant="caption"
      // A minute may pass between the server's HTML and the browser's.
      suppressHydrationWarning
      sx={{ color: "text.secondary", flexShrink: 0 }}
    >
      {shortTimeAgo(new Date(date))}
    </Typography>
  );
}
