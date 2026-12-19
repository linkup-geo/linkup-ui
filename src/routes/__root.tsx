import { Box } from "@mui/material";
import type { QueryClient } from "@tanstack/react-query";
import {
  createRootRouteWithContext,
  HeadContent,
  Outlet,
} from "@tanstack/react-router";
import { lazy, Suspense } from "react";

import Header from "@/components/auth/Header";
import ErrorPage from "@/components/common/ErrorPage";
import NotFoundPage from "@/components/common/NotFoundPage";
import OfflineNotice from "@/components/common/OfflineNotice";

export type RouterContext = {
  queryClient: QueryClient;
  auth: {
    isLoggedIn: () => boolean;
    /** Resolves once we know whether there is a session. */
    sessionChecked: () => Promise<unknown>;
  };
};

// Loaded only in development, so devtools never reach the production bundle.
const Devtools = import.meta.env.DEV
  ? lazy(() => import("@/components/common/Devtools"))
  : () => null;

export const Route = createRootRouteWithContext<RouterContext>()({
  head: () => ({ meta: [{ title: "LinkUp" }] }),
  component: RootLayout,
  notFoundComponent: () => <NotFoundPage />,
  errorComponent: ErrorPage,
});

function RootLayout() {
  return (
    <>
      <HeadContent />
      <Box
        sx={{
          minHeight: "100dvh",
          display: "flex",
          flexDirection: "column",
          bgcolor: "background.default",
        }}
      >
        <Header />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            pl: "env(safe-area-inset-left)",
            pr: "env(safe-area-inset-right)",
          }}
        >
          <Outlet />
        </Box>
      </Box>
      <OfflineNotice />
      <Suspense>
        <Devtools />
      </Suspense>
    </>
  );
}
