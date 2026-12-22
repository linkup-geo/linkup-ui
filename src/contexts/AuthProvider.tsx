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
import { refreshAccessToken } from "@/api/refresh";
import {
  getAccessToken,
  setAccessToken,
  subscribeToAccessToken,
} from "@/api/token";
import SplashScreen from "@/components/common/SplashScreen";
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
  const [checkedSession, setCheckedSession] = useState(false);
  const token = useSyncExternalStore(subscribeToAccessToken, getAccessToken);

  // Restore the session from the refresh cookie before rendering the app.
  useEffect(() => {
    refreshAccessToken().then((accessToken) => {
      setAccessToken(accessToken);
      setCheckedSession(true);
    });
  }, []);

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
    try {
      await logoutRequest();
    } finally {
      setAccessToken(null);
      // Nothing of the previous user's data may stay in the cache.
      queryClient.clear();
    }
  }, [queryClient]);

  const value = useMemo(
    () => ({ user, isLoggedIn: !!token, isUserLoading, logIn, logOut }),
    [user, token, isUserLoading, logIn, logOut],
  );

  if (!checkedSession) return <SplashScreen />;

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components -- the hook belongs with its provider
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
