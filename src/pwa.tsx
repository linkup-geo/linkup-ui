import { Button } from "@mui/material";
import toast from "react-hot-toast";
import { registerSW } from "virtual:pwa-register";

/** Installs the service worker and offers a reload when a new version is out. */
export function registerServiceWorker() {
  const update = registerSW({
    onNeedRefresh() {
      // Never reload on our own: someone may be halfway through a post.
      toast(
        <>
          New version available
          <Button size="small" sx={{ ml: 1 }} onClick={() => update(true)}>
            Reload
          </Button>
        </>,
        { id: "new-version", duration: Infinity },
      );
    },
  });
}
