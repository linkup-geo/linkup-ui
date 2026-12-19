import axios, { isAxiosError } from "axios";

const REFRESH_RETRY_DELAY_MS = 300;

// A bare client: a failed refresh must not go through the 401 interceptor.
const refreshClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

let refreshing: Promise<string | null> | null = null;

async function requestAccessToken(): Promise<string | null> {
  const request = () => refreshClient.post<string>("/auth/refresh-token");
  try {
    const response = await request().catch(async (error) => {
      if (error?.response?.status !== 401) throw error;
      // Another tab may have just rotated the refresh cookie, so try once more with the new one.
      await new Promise((resolve) =>
        setTimeout(resolve, REFRESH_RETRY_DELAY_MS),
      );
      return request();
    });
    return response.data || null;
  } catch (error) {
    // Only a refusal means "logged out"; being offline or rate limited doesn't.
    const status = isAxiosError(error) ? error.response?.status : undefined;
    if (status === 400 || status === 401 || status === 403) {
      return null;
    }
    throw error;
  }
}

/**
 * A new access token from the refresh cookie, or null when the visitor isn't
 * logged in. Rejects when the server can't tell (offline, error, rate limit).
 * The refresh token rotates on every use, so all callers share one request.
 */
export function refreshAccessToken(): Promise<string | null> {
  refreshing ??= requestAccessToken().finally(() => {
    refreshing = null;
  });
  return refreshing;
}
