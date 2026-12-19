"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { getCurrentUser, logout as logoutRequest } from "@/api/auth";
import { queryKeys } from "@/api/queryKeys";
import { onSessionEnd, refreshSession } from "@/api/session";
import type { CurrentUser } from "@/types/user";

export type AuthContextType = {
  user: CurrentUser | undefined;
  isLoggedIn: boolean;
  isUserLoading: boolean;
  /** Call after a login or registration has set the session cookies. */
  logIn: () => void;
  logOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

type AuthProviderProps = {
  /** From the request's cookies, so the server and the browser agree. */
  hasSession: boolean;
  children: ReactNode;
};

export function AuthProvider({ hasSession, children }: AuthProviderProps) {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(hasSession);

  const { data: user, isLoading: isUserLoading } = useQuery({
    queryKey: queryKeys.me,
    queryFn: getCurrentUser,
    enabled: isLoggedIn,
  });

  useEffect(
    () =>
      onSessionEnd(() => {
        setIsLoggedIn(false);
        queryClient.removeQueries({ queryKey: queryKeys.me });
      }),
    [queryClient],
  );

  // The access token had expired, so the server rendered the page for a
  // visitor. Refresh the session and load everything again as the user.
  useEffect(() => {
    if (!hasSession || queryClient.getQueryData(queryKeys.me)) return;
    refreshSession(performance.timeOrigin).then(
      (isStillLoggedIn) => {
        if (isStillLoggedIn) queryClient.invalidateQueries();
      },
      () => {}, // Offline: the queries retry once the network is back.
    );
  }, [hasSession, queryClient]);

  const logIn = useCallback(() => {
    setIsLoggedIn(true);
    // Everything loaded as a visitor (likes, follows) is now out of date, in
    // our cache and in the router's.
    queryClient.invalidateQueries();
    router.refresh();
  }, [queryClient, router]);

  const logOut = useCallback(async () => {
    await logoutRequest();
    // A fresh page: nothing of the previous user's data stays in memory.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- on purpose, see above
    window.location.assign("/");
  }, []);

  const value = useMemo(
    () => ({
      user: isLoggedIn ? user : undefined,
      isLoggedIn,
      isUserLoading,
      logIn,
      logOut,
    }),
    [user, isLoggedIn, isUserLoading, logIn, logOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components -- the hook belongs with its provider
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
