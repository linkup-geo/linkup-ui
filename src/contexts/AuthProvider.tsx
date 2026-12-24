"use client";

import { CloudOffOutlined } from "@mui/icons-material";
import { Button } from "@mui/material";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

import { getCurrentUser, logout as logoutRequest } from "@/api/auth";
import { queryKeys } from "@/api/queryKeys";
import { restoreSession } from "@/api/session";
import {
  forgetSession,
  getAccessToken,
  hadSession,
  setAccessToken,
  subscribeToAccessToken,
} from "@/api/token";
import SplashScreen from "@/components/common/SplashScreen";
import StatusPage from "@/components/common/StatusPage";
import { useStarted } from "@/hooks/useStarted";
import type { CurrentUser } from "@/types/user";

export type AuthContextType = {
  user: CurrentUser | undefined;
  isLoggedIn: boolean;
  isUserLoading: boolean;
  /** Stores the access token returned by login, register or a refresh. */
  logIn: (accessToken: string) => void;
  logOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const token = useSyncExternalStore(
    subscribeToAccessToken,
    getAccessToken,
    () => null,
  );
  const isStarted = useStarted();
  // Visitors see the app right away; a returning user waits for their session.
  const [session, setSession] = useState<"checking" | "ready" | "unreachable">(
    () => (hadSession() ? "checking" : "ready"),
  );

  useEffect(() => {
    const check = () =>
      restoreSession().then(
        (restored) => {
          // Pages may already show data loaded as a visitor.
          if (restored) queryClient.invalidateQueries();
          setSession("ready");
        },
        () => setSession((now) => (now === "checking" ? "unreachable" : now)),
      );
    check();
    window.addEventListener("online", check);
    return () => window.removeEventListener("online", check);
  }, [queryClient]);

  const { data: user, isLoading: isUserLoading } = useQuery({
    queryKey: queryKeys.me,
    queryFn: getCurrentUser,
    enabled: !!token,
  });

  const logIn = useCallback(
    (accessToken: string) => {
      setAccessToken(accessToken);
      // Data loaded while logged out (likes, follows) is now stale.
      queryClient.invalidateQueries();
    },
    [queryClient],
  );

  const logOut = useCallback(async () => {
    await logoutRequest();
    forgetSession();
    // A fresh page: nothing of the previous user's data stays in memory.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- on purpose, see above
    window.location.assign("/");
  }, []);

  const value = useMemo(
    () => ({ user, isLoggedIn: !!token, isUserLoading, logIn, logOut }),
    [user, token, isUserLoading, logIn, logOut],
  );

  // The server can't know who is asking, so its HTML always holds the splash.
  if (!isStarted || session === "checking") return <SplashScreen />;
  if (session === "unreachable") {
    return (
      <StatusPage
        icon={<CloudOffOutlined />}
        title="Can't reach LinkUp"
        description="Check your connection. You're still logged in."
        action={
          <Button variant="contained" onClick={() => window.location.reload()}>
            Try again
          </Button>
        }
        fullScreen
      />
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components -- the hook belongs with its provider
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
