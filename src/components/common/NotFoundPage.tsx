import { ExploreOff } from "@mui/icons-material";
import {} from "@mui/material";

import { RouterButton } from "@/components/common/RouterLinks";

import StatusPage from "./StatusPage";

export default function NotFoundPage({
  title = "Page not found",
  description = "The link may be broken, or the page may have been removed.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <StatusPage
      icon={<ExploreOff />}
      title={title}
      description={description}
      action={
        <RouterButton to="/" variant="contained">
          Go to the feed
        </RouterButton>
      }
    />
  );
}
