"use client";

import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import {
  onlineManager,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { type ReactNode, useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";

import { AuthProvider } from "@/contexts/AuthProvider";
import theme from "@/theme";

const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        // Going back to a page doesn't refetch what was just loaded.
        staleTime: 30_000,
        // Retry network and server errors once; a 4xx won't change on retry.
        retry: (failureCount, error) =>
          failureCount < 1 &&
          !(isAxiosError(error) && (error.response?.status ?? 500) < 500),
      },
    },
  });

export default function Providers({ children }: { children: ReactNode }) {
  // Created per render tree: on the server, people must never share a cache.
  const [queryClient] = useState(createQueryClient);

  // Queries pause while offline instead of failing.
  useEffect(() => onlineManager.setOnline(navigator.onLine), []);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AuthProvider>{children}</AuthProvider>
        <Toaster position="bottom-center" />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
