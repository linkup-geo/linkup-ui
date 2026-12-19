import axios, { type InternalAxiosRequestConfig } from "axios";

import { refreshSession } from "./session";

/** Talks to the API through our own server, which adds the access token. */
export const apiClient = axios.create({ baseURL: "/api" });

type Config = InternalAxiosRequestConfig & {
  _sentAt?: number;
  _retried?: boolean;
};

apiClient.interceptors.request.use((config: Config) => {
  config._sentAt = Date.now();
  return config;
});

// On a 401, refresh the session once and repeat the request.
apiClient.interceptors.response.use(undefined, async (error) => {
  const config = error.config as Config | undefined;
  // Here a 401 means a wrong password, not an old token.
  const isLogin = config?.url === "/auth/login";
  if (
    error.response?.status !== 401 ||
    !config?._sentAt ||
    config._retried ||
    isLogin
  ) {
    throw error;
  }

  config._retried = true;
  // If the refresh itself fails (offline), keep the session as it is.
  const isLoggedIn = await refreshSession(config._sentAt).catch(() => {
    throw error;
  });
  if (!isLoggedIn) throw error;
  return apiClient(config);
});
