/**
 * The access token lives in memory only; the refresh token is an http-only
 * cookie. Axios, the router guards and React all read the token from here.
 */
let accessToken: string | null = null;
const listeners = new Set<() => void>();

export const getAccessToken = () => accessToken;

export function setAccessToken(token: string | null) {
  if (token === accessToken) return;
  accessToken = token;
  listeners.forEach((listener) => listener());
}

export function subscribeToAccessToken(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
