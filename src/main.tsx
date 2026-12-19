import "@fontsource-variable/inter";
import "./styles.css";

import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import {
  onlineManager,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { isAxiosError } from "axios";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";

import { restoreSession } from "./api/session";
import {
  getAccessToken,
  hadSession,
  subscribeToAccessToken,
} from "./api/token";
import RouteLoader from "./components/common/RouteLoader";
import { AuthProvider } from "./contexts/AuthProvider";
import { registerServiceWorker } from "./pwa";
import { routeTree } from "./routeTree.gen";
import theme from "./theme";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Hovering a link preloads its page; don't refetch what was just loaded.
      staleTime: 30_000,
      // Retry network and server errors once; a 4xx won't change on retry.
      retry: (failureCount, error) =>
        failureCount < 1 &&
        !(isAxiosError(error) && (error.response?.status ?? 500) < 500),
    },
  },
});

const router = createRouter({
  routeTree,
  context: {
    queryClient,
    auth: {
      isLoggedIn: () => !!getAccessToken(),
      sessionChecked: () => restoreSession().catch(() => null),
    },
  },
  defaultPreload: "intent",
  defaultPendingComponent: () => <RouteLoader label="Loading the page" />,
  scrollRestoration: true,
});

// When the session ends (logout or a failed refresh), re-run the route guards.
subscribeToAccessToken(() => {
  if (!getAccessToken()) router.invalidate();
});

// A session found in the background may move someone off the login page.
if (!hadSession()) {
  restoreSession().then(
    (token) => (token ? router.invalidate() : undefined),
    () => {},
  );
}

// Queries pause while offline instead of failing.
onlineManager.setOnline(navigator.onLine);

registerServiceWorker();

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

createRoot(document.getElementById("app")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AuthProvider>
          <RouterProvider router={router} />
        </AuthProvider>
        <Toaster position="bottom-center" />
      </ThemeProvider>
    </QueryClientProvider>
  </StrictMode>,
);
