import ReactDOM from "react-dom/client";
import { RouterProvider, createRouter } from "@tanstack/react-router";

import * as TanStackQueryProvider from "./integrations/tanstack-query/root-provider.tsx";

// Import the generated route tree
import { routeTree } from "./routeTree.gen";

import "./styles.css";
import { ThemeProvider } from "@emotion/react";
import theme from "./theme.ts";
import CssBaseline from "@mui/material/CssBaseline";
import { AuthProvider, useAuth } from "./contexts/AuthProvider.tsx";
import { Toaster } from "react-hot-toast";

// Create a new router instance

const TanStackQueryProviderContext = TanStackQueryProvider.getContext();
const router = createRouter({
  routeTree,
  context: {
    ...TanStackQueryProviderContext,
    auth: undefined!,
  },
  defaultPreload: "intent",
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultPreloadStaleTime: 0,
});

// Register the router instance for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

function AppWithRouter() {
  const auth = useAuth();
  return (
    <RouterProvider
      router={router}
      context={{
        ...TanStackQueryProviderContext,
        auth,
      }}
    />
  );
}

// Render the app
const rootElement = document.getElementById("app");
if (rootElement && !rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <TanStackQueryProvider.Provider {...TanStackQueryProviderContext}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AuthProvider>
          <AppWithRouter />
          <Toaster position="bottom-center" />
        </AuthProvider>
      </ThemeProvider>
    </TanStackQueryProvider.Provider>,
  );
}
