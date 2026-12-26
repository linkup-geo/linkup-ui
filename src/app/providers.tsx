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

import { queryKeys } from "@/api/queryKeys";
import { AuthProvider } from "@/contexts/AuthProvider";
import theme from "@/theme";
import type { CurrentUser } from "@/types/user";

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

type ProvidersProps = {
  session: string | undefined;
  user: CurrentUser | null | undefined;
  children: ReactNode;
};

export default function Providers({ session, user, children }: ProvidersProps) {
  // Created per render tree: on the server, people must never share a cache.
  const [queryClient] = useState(() => {
    const client = createQueryClient();
    if (user) client.setQueryData(queryKeys.me, user);
    return client;
  });

  // Queries pause while offline instead of failing.
  useEffect(() => onlineManager.setOnline(navigator.onLine), []);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AuthProvider session={session}>{children}</AuthProvider>
        <Toaster position="bottom-center" />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
