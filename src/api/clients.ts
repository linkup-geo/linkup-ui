import axios, { type InternalAxiosRequestConfig } from "axios";

import { refreshAccessToken } from "./refresh";
import { getAccessToken, setAccessToken } from "./token";

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

type RetriableConfig = InternalAxiosRequestConfig & { _retried?: boolean };

apiClient.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// On a 401, get a new access token once and repeat the request with it.
apiClient.interceptors.response.use(undefined, async (error) => {
  const config = error.config as RetriableConfig | undefined;
  if (error.response?.status !== 401 || !config || config._retried) {
    throw error;
  }

  config._retried = true;
  // If the refresh itself fails (offline), keep the session as it is.
  const token = await refreshAccessToken().catch(() => {
    throw error;
  });
  setAccessToken(token);
  if (!token) throw error;

  config.headers.Authorization = `Bearer ${token}`;
  return apiClient(config);
});
